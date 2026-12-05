import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterAll, describe, expect, it, vi } from "vitest";

const root = fs.mkdtempSync(path.join(os.tmpdir(), "tikmaker-take-"));
process.env.TIKMAKER_ROOT = root;
process.env.ELEVENLABS_API_KEY = "test-key";
const { generateVoiceTake } = await import("../voice.js");
const { voicedSceneSeconds } = await import("../../src/agent/agentVoice.js");
afterAll(() => fs.rmSync(root, { recursive: true, force: true }));

// An alignment where every character takes 0.1 s and a blank line 0.6 s.
function alignment(text: string) {
  const characters = [...text];
  const starts: number[] = [];
  const ends: number[] = [];
  let t = 0;
  for (const c of characters) {
    const d = c === "\n" ? 0.3 : 0.1;
    starts.push(t);
    ends.push(t + d);
    t += d;
  }
  return { characters, character_start_times_seconds: starts, character_end_times_seconds: ends };
}

describe("one take for the whole script", () => {
  it("voices every line in one request and cuts it in the pauses between them", async () => {
    const fetch = vi.fn(async (_url: string, init: { body: string }) => {
      const { text } = JSON.parse(init.body);
      return new Response(JSON.stringify({ audio_base64: "", alignment: alignment(text) }), { status: 200 });
    });
    vi.stubGlobal("fetch", fetch);
    const { clip, parts } = await generateVoiceTake(["Hi there.", "Bye now."], "take");

    expect(fetch).toHaveBeenCalledTimes(1);
    expect(JSON.parse((fetch.mock.calls[0] as unknown as [string, { body: string }])[1].body).text).toBe(
      "Hi there.\n\nBye now.",
    );
    expect(parts.map((p) => p.words.map((w) => w.text))).toEqual([
      ["Hi", "there."],
      ["Bye", "now."],
    ]);
    // the parts touch, in the middle of the pause: no seam, no cut word
    expect(parts[0].start).toBe(0);
    expect(parts[0].end).toBeCloseTo(parts[1].start);
    expect(parts[0].end).toBeGreaterThan(parts[0].words[1].end);
    expect(parts[1].start).toBeLessThan(parts[1].words[0].start);
    // a scene is as long as its part
    expect(
      voicedSceneSeconds({ sfxId: clip.id, words: parts[0].words, start: parts[0].start, end: parts[0].end }),
    ).toBeCloseTo(parts[0].end - parts[0].start);
  });
});
