import {
  voiceSettingsSchema,
  type VoiceSettings,
} from "../src/schema/voiceSettings.js";
import type { CaptionWord } from "../src/schema/project.js";
import {
  alignmentToWords,
  type CharacterAlignment,
} from "../src/utils/captionWords.js";
import { readJson, slugify, writeJson } from "./db.js";
import { savePublicFile } from "./uploads.js";
import { readSfxManifest, SFX_MANIFEST, type CustomSfx } from "./trpc/sfx.js";

// Text → an ElevenLabs voiceover: the mp3 saved under public/assets/voice,
// listed in the sound manifest (group "voice"), plus the time each word is
// spoken (for captions). One place for it, because two callers need it: the
// editor's "Generate voiceover" button (trpc/voice.ts) and the agent's voice
// step, which voices every scene of a finished run.

export const VOICE_SETTINGS = "voice-settings.json";
const OUTPUT_FORMAT = "mp3_44100_128";
const FOLDER = "assets/voice";

// Why a voiceover could not be made. `reason` lets the tRPC route pick its
// error code: no key is the user's setup, a refusal is ElevenLabs'.
export class VoiceError extends Error {
  constructor(
    message: string,
    readonly reason: "no-key" | "elevenlabs",
  ) {
    super(message);
  }
}

export type GeneratedVoice = CustomSfx & { words: CaptionWord[] };

// `around`: what is said just before and after this clip (the scenes next to
// it). ElevenLabs reads it to keep the pace and the intonation of one
// continuous voiceover – without it every scene is voiced on its own, and a
// short punchy hook comes out faster and louder than the rest.
export async function generateVoice(
  text: string,
  label?: string,
  overrides: Partial<VoiceSettings> = {},
  around: { previous?: string; next?: string } = {},
): Promise<GeneratedVoice> {
  // Read at call time, not import time, so editing .env.local + restarting
  // is all it takes.
  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey)
    throw new VoiceError(
      "ELEVENLABS_API_KEY is missing. Add it to .env.local and restart.",
      "no-key",
    );

  // Any setting given here overrides the saved one for THIS clip.
  const saved = voiceSettingsSchema.parse(await readJson(VOICE_SETTINGS, {}));
  const settings = { ...saved, ...overrides };

  // The /with-timestamps endpoint returns the audio base64-encoded inside
  // JSON, next to a per-character alignment.
  const response = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${settings.voiceId}/with-timestamps?output_format=${OUTPUT_FORMAT}`,
    {
      method: "POST",
      headers: { "xi-api-key": apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        text,
        model_id: settings.modelId,
        ...(around.previous ? { previous_text: around.previous } : {}),
        ...(around.next ? { next_text: around.next } : {}),
        voice_settings: {
          stability: settings.stability,
          similarity_boost: settings.similarityBoost,
          style: settings.style,
          use_speaker_boost: settings.speakerBoost,
          speed: settings.speed,
        },
      }),
    },
  );
  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new VoiceError(
      `ElevenLabs ${response.status}: ${detail.slice(0, 400)}`,
      "elevenlabs",
    );
  }

  const name = label?.trim() || text.slice(0, 40);
  const id = `vo-${slugify(name)}-${Date.now().toString(36)}`;
  const file = `${id}.mp3`;
  const body = (await response.json()) as {
    audio_base64: string;
    alignment?: CharacterAlignment | null;
  };
  await savePublicFile(FOLDER, file, Buffer.from(body.audio_base64, "base64"));
  // The words are not saved in the manifest: the caller stores them on the
  // project's audio clip, where the render can read them.
  const words = body.alignment ? alignmentToWords(body.alignment) : [];

  const clip: CustomSfx = {
    id,
    label: name,
    file,
    src: `/${FOLDER}/${file}`,
    group: "voice",
  };
  await writeJson(SFX_MANIFEST, [...(await readSfxManifest()), clip]);
  return { ...clip, words };
}

// One take for a whole script: every line voiced in ONE request, so the voice
// keeps one breath, one pace and one intonation from the first line to the
// last – voicing each scene on its own made every sentence sound like a new
// recording and cut its tail. The take is then split into the lines' parts at
// the middle of the pause between them: each part is [start, end) seconds of
// the same file, and the parts touch, so laid one after another they play the
// take without a seam. `words` – each part's words, in seconds of the file.
export type TakePart = { start: number; end: number; words: CaptionWord[] };

export async function generateVoiceTake(
  lines: string[],
  label: string,
  overrides: Partial<VoiceSettings> = {},
): Promise<{ clip: GeneratedVoice; parts: TakePart[] }> {
  const clip = await generateVoice(lines.join("\n\n"), label, overrides);
  // alignmentToWords splits on whitespace, so each line's words are its
  // whitespace-separated tokens, in order.
  const counts = lines.map((line) => line.split(/\s+/).filter(Boolean).length);
  const total = counts.reduce((a, b) => a + b, 0);
  if (total !== clip.words.length)
    throw new VoiceError(
      `The take has ${clip.words.length} words, the lines ${total}`,
      "elevenlabs",
    );
  const groups: CaptionWord[][] = [];
  let at = 0;
  for (const n of counts) {
    groups.push(clip.words.slice(at, at + n));
    at += n;
  }
  const parts = groups.map((words, i) => {
    const before = groups[i - 1];
    const next = groups[i + 1];
    const first = words[0]?.start ?? 0;
    const last = words[words.length - 1]?.end ?? first;
    const start = before ? (before[before.length - 1].end + first) / 2 : 0;
    const end = next ? (last + next[0].start) / 2 : last + 0.6;
    return { start, end, words };
  });
  return { clip, parts };
}
