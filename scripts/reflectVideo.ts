// Builds a Reflect video project from its script
// (knowledge/workspaces/reflect/videos/<name>.json): voices the WHOLE script
// in one ElevenLabs take (one breath, one intonation), cuts it into the
// scenes in the pauses between the lines, so each scene plays its part of
// the same file and the voice runs on without a seam; joins the scenes with
// "blend" (the next fills in over the last), lays the soft sounds on their
// words and the ambient bed under it all, and writes db/projects/<id>.json –
// the code scenes in src/generated/<folder>/scene-N.tsx draw the pictures.
//
// The take is kept in the script file (take: { text, sfxId, … }); it is made
// again only when a line, the voice or its speed changes.
//
//   npx tsx scripts/reflectVideo.ts knowledge/workspaces/reflect/videos/a-breakup.json
import fs from "node:fs";
import path from "node:path";
import { config as loadEnv } from "dotenv";

loadEnv({ path: path.resolve(".env.local") });
// The key may come from the network proxy instead of .env.local.
process.env.ELEVENLABS_API_KEY ||= "proxy-injected";

const { generateVoiceTake } = await import("../server/voice.js");

const FPS = 30;
// The Reflect voice: soft, warm, unhurried (ElevenLabs "Sarah").
const VOICE = {
  voiceId: "EXAVITQu4vr4xnSDxMaL",
  modelId: "eleven_multilingual_v2",
  speed: 1.06,
  stability: 0.5,
  similarityBoost: 0.8,
  style: 0.2,
  speakerBoost: true,
};

type Word = { text: string; start: number; end: number };
type Part = { start: number; end: number; words: Word[] };
type SpecScene = {
  role: string;
  vo: string;
  brief: string;
  tone?: "night" | "cream";
  // sounds on spoken words: [word, sfx id] ("^" = the scene's first frame)
  sfx?: [string, string][];
  // seconds of extra quiet after this line (it falls in the pause, so the
  // voice is not cut – the pause is only longer)
  hold?: number;
};
type Spec = {
  id: string;
  folder: string;
  title: string;
  premise: string;
  voiceId?: string;
  speed?: number; // the voice's speed (default 1.06)
  scenes: SpecScene[];
  take?: { text: string; voiceId: string; speed: number; sfxId: string; parts: Part[] };
};

const specPath = process.argv[2];
if (!specPath) {
  console.error("Usage: npx tsx scripts/reflectVideo.ts <script.json>");
  process.exit(1);
}
const spec = JSON.parse(fs.readFileSync(specPath, "utf-8")) as Spec;
const voice = { ...VOICE, ...(spec.voiceId ? { voiceId: spec.voiceId } : {}), ...(spec.speed ? { speed: spec.speed } : {}) };
const lines = spec.scenes.map((s) => s.vo);
const text = lines.join("\n\n");

if (!spec.take || spec.take.text !== text || spec.take.voiceId !== voice.voiceId || spec.take.speed !== voice.speed) {
  console.log(`voicing ${lines.length} lines in one take…`);
  const { clip, parts } = await generateVoiceTake(lines, `${spec.id} take`, voice);
  spec.take = { text, voiceId: voice.voiceId, speed: voice.speed, sfxId: clip.id, parts };
  for (const scene of spec.scenes) delete (scene as { voice?: unknown }).voice;
  fs.writeFileSync(specPath, JSON.stringify(spec, null, 2) + "\n");
}
const take = spec.take;

const clean = (w: string) => w.toLowerCase().replace(/[^a-z0-9']/g, "");
const LEAD = 0.2; // a breath before the first word of the video

let frame = 0;
const scenes = [];
const audioClips = [];
for (const [i, scene] of spec.scenes.entries()) {
  const part = take.parts[i];
  // the part of the take this scene plays; the first starts a breath early
  const playFrom = Math.round(part.start * FPS);
  const playTo = Math.round(part.end * FPS);
  const lead = i === 0 ? Math.round(LEAD * FPS) : 0;
  const hold = Math.round((scene.hold ?? 0) * FPS);
  const n = lead + (playTo - playFrom) + hold;
  scenes.push({
    id: `${spec.id}-${i + 1}`,
    type: "code",
    plan: { role: scene.role, visualBrief: scene.brief },
    vo: scene.vo,
    background: "stage",
    content: {},
    stage: "full",
    durationSeconds: n / FPS,
    motion: { transition: i === 0 ? "cut" : "blend", entrance: "none" },
    code: { file: `${spec.folder}/scene-${i + 1}.tsx` },
  });
  audioClips.push({
    id: `vo-${spec.id}-${i + 1}`,
    sfxId: take.sfxId,
    from: frame + lead,
    startFrom: playFrom,
    durationInFrames: playTo - playFrom,
    volume: 1,
    voiceText: scene.vo,
    words: part.words,
  });
  for (const [j, [word, sfxId]] of (scene.sfx ?? []).entries()) {
    const at = word === "^" ? part.start : part.words.find((w) => clean(w.text) === clean(word))?.start;
    if (at === undefined) throw new Error(`Scene ${i + 1}: "${word}" is not in its line`);
    audioClips.push({
      id: `sfx-${spec.id}-${i + 1}-${j}`,
      sfxId,
      from: Math.max(0, frame + lead + Math.round(at * FPS) - playFrom - 2),
      volume: 0.5,
      lane: 1,
    });
  }
  frame += n;
}

const project = {
  id: spec.id,
  title: spec.title,
  fps: 30,
  width: 1080,
  height: 1920,
  workspaceId: "reflect",
  storyPlan: { premise: spec.premise },
  scenes,
  audioClips,
  // the words on screen are the scenes' own key phrases, not captions
  captions: { enabled: false },
  music: { sfxId: "reflect-ambient", volume: 0.3, duckVolume: 0.13, fadeInFrames: 20, fadeOutFrames: 50 },
};
fs.writeFileSync(`db/projects/${spec.id}.json`, JSON.stringify(project, null, 2) + "\n");
console.log(`${spec.id}: ${scenes.length} scenes, ${(frame / FPS).toFixed(1)} s`);
