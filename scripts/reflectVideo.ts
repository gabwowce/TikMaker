// Builds a Reflect video project from its script
// (knowledge/workspaces/reflect/videos/<name>.json): voices every scene with
// ElevenLabs (the Reflect voice – one calm voice for the channel), times each
// scene by its voice, lays the soft sounds on the words they belong to and
// the ambient bed under it all, and writes db/projects/<id>.json – the code
// scenes in src/generated/<folder>/scene-N.tsx draw the pictures.
//
// The voice is kept in the script file (voice: { text, sfxId, words }), so
// running it again only voices the lines that changed.
//
//   npx tsx scripts/reflectVideo.ts knowledge/workspaces/reflect/videos/a-breakup.json
import fs from "node:fs";
import path from "node:path";
import { config as loadEnv } from "dotenv";

loadEnv({ path: path.resolve(".env.local") });
// The key may come from the network proxy instead of .env.local.
process.env.ELEVENLABS_API_KEY ||= "proxy-injected";

const { generateVoice } = await import("../server/voice.js");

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
type SpecScene = {
  role: string;
  vo: string;
  brief: string;
  tone?: "night" | "cream";
  // sounds on spoken words: [word, sfx id] (the first time the word is said)
  sfx?: [string, string][];
  // seconds of quiet after the last word (default 0.4)
  hold?: number;
  voice?: { text: string; sfxId: string; words: Word[]; voiceId?: string; speed?: number };
};
type Spec = {
  id: string;
  folder: string;
  title: string;
  premise: string;
  voiceId?: string;
  scenes: SpecScene[];
};

const specPath = process.argv[2];
if (!specPath) {
  console.error("Usage: npx tsx scripts/reflectVideo.ts <script.json>");
  process.exit(1);
}
const spec = JSON.parse(fs.readFileSync(specPath, "utf-8")) as Spec;
const voice = { ...VOICE, ...(spec.voiceId ? { voiceId: spec.voiceId } : {}) };

const clean = (w: string) => w.toLowerCase().replace(/[^a-z0-9']/g, "");

for (const [i, scene] of spec.scenes.entries()) {
  if (scene.voice?.text === scene.vo && scene.voice.voiceId === voice.voiceId && scene.voice.speed === voice.speed) continue;
  process.stdout.write(`voicing ${i + 1}/${spec.scenes.length}: ${scene.vo}\n`);
  const clip = await generateVoice(scene.vo, `${spec.id} scene ${i + 1}`, voice, {
    previous: spec.scenes[i - 1]?.vo,
    next: spec.scenes[i + 1]?.vo,
  });
  scene.voice = { text: scene.vo, sfxId: clip.id, words: clip.words, voiceId: voice.voiceId, speed: voice.speed };
  fs.writeFileSync(specPath, JSON.stringify(spec, null, 2) + "\n");
}

let frame = 0;
const scenes = [];
const audioClips = [];
for (const [i, scene] of spec.scenes.entries()) {
  const words = scene.voice!.words;
  const spoken = words.length ? words[words.length - 1].end : 1.5;
  const lead = 0.15; // a breath before the line
  const seconds = Math.max(2.2, lead + spoken + (scene.hold ?? 0.4));
  const n = Math.round(seconds * FPS);
  scenes.push({
    id: `${spec.id}-${i + 1}`,
    type: "code",
    plan: { role: scene.role, visualBrief: scene.brief },
    vo: scene.vo,
    background: "stage",
    content: {},
    stage: "full",
    durationSeconds: n / FPS,
    motion: { transition: "cut", entrance: "none" },
    code: { file: `${spec.folder}/scene-${i + 1}.tsx` },
  });
  const voiceFrom = frame + Math.round(lead * FPS);
  audioClips.push({
    id: `vo-${spec.id}-${i + 1}`,
    sfxId: scene.voice!.sfxId,
    from: voiceFrom,
    durationInFrames: Math.ceil((spoken + 0.3) * FPS),
    volume: 1,
    voiceText: scene.vo,
    words,
  });
  for (const [j, [word, sfxId]] of (scene.sfx ?? []).entries()) {
    const at = word === "^" ? -lead : words.find((w) => clean(w.text) === clean(word))?.start;
    if (at === undefined) throw new Error(`Scene ${i + 1}: "${word}" is not in its line`);
    audioClips.push({
      id: `sfx-${spec.id}-${i + 1}-${j}`,
      sfxId,
      from: Math.max(0, voiceFrom + Math.round(at * FPS) - 2),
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
