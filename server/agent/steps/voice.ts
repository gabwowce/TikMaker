import type { VoiceInRun } from "../../../src/agent/run/5-voice.js";
import { generateVoiceTake } from "../../voice.js";
import type { Job } from "../job.js";

// 5 Result: every scene's voiceover from ElevenLabs. Code, not AI – the text
// is the approved script's. Saved after each scene, so the panel can show the
// progress and a failure keeps the scenes already voiced.
// The whole script in ONE take (server/voice.ts generateVoiceTake): one
// breath and one intonation for the video; each scene plays its part of it.
export async function voiceScenes(job: Job): Promise<void> {
  const scenes = job.run.script?.scenes ?? [];
  if (!scenes.length) return;
  const { clip, parts } = await generateVoiceTake(
    scenes.map((scene) => scene.voiceover),
    `${job.run.id} voiceover`,
  );
  const voiced: VoiceInRun["scenes"] = parts.map((part) => ({
    sfxId: clip.id,
    words: part.words,
    start: part.start,
    end: part.end,
  }));
  await job.save({ voice: { scenes: voiced } });
}

// What is said just before and after scene `n` (ElevenLabs' previous_text /
// next_text).
export function voiceAround(
  scenes: { voiceover: string }[],
  n: number,
): { previous?: string; next?: string } {
  return {
    ...(scenes[n - 1] ? { previous: scenes[n - 1].voiceover } : {}),
    ...(scenes[n + 1] ? { next: scenes[n + 1].voiceover } : {}),
  };
}
