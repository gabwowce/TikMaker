import { describe, expect, it } from "vitest";
import { z } from "zod";
import { describeSlots, field } from "../fields";
import { wordFrame } from "../kit";
import { sceneParams } from "../../code/params";

describe("code scene slots", () => {
  const schema = z.object({
    photo: field.photo("Burning dollar", "a dollar bill on fire"),
    title: z.string().default("One *endless* session"),
    demo: field.recording("Demo", "type /clear"),
  });

  it("lists only the photo and recording slots, in order", () => {
    expect(describeSlots(schema)).toEqual([
      { key: "photo", kind: "photo", label: "Burning dollar", hint: "a dollar bill on fire" },
      { key: "demo", kind: "recording", label: "Demo", hint: "type /clear" },
    ]);
  });

  it("gives the component the defaults", () => {
    expect(sceneParams({ schema }, {})).toEqual({
      photo: "",
      title: "One *endless* session",
      demo: "",
    });
  });
});

describe("wordFrame", () => {
  const words = [
    { text: "Teams", frame: 0, endFrame: 8 },
    { text: "spend", frame: 9, endFrame: 16 },
    { text: "thirteen", frame: 18, endFrame: 25 },
    { text: "dollars,", frame: 26, endFrame: 38 },
    { text: "dollars", frame: 60, endFrame: 70 },
  ];
  it("finds the word whatever its case and punctuation", () => {
    expect(wordFrame(words, "Dollars")).toBe(26);
    expect(wordFrame(words, "dollars", 0, 4)).toBe(60);
  });
  it("falls back when it is not said", () => {
    expect(wordFrame(words, "euros", 42)).toBe(42);
  });
});
