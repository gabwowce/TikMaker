import { describe, expect, it } from "vitest";
import { parseAgentText } from "../agentText";

describe("parseAgentText", () => {
  it("splits assumptions into a list", () => {
    expect(
      parseAgentText("What I assumed (template): Only the numbers are used. · Faceless. · 30 s"),
    ).toEqual({
      kind: "assumed",
      title: "template",
      items: ["Only the numbers are used.", "Faceless.", "30 s"],
    });
  });

  it("takes the stronger angle out of a value check", () => {
    expect(
      parseAgentText("Value check – a weak idea: Nothing is shown. A stronger angle: Do the job on camera."),
    ).toEqual({
      kind: "value",
      title: "a weak idea",
      items: ["Nothing is shown."],
      tip: "Do the job on camera.",
    });
  });

  it("keeps a short title before a colon", () => {
    expect(parseAgentText("Self-review, round 1: scene 2 overlaps · scene 4 is small")).toEqual({
      kind: "plain",
      title: "Self-review, round 1",
      items: ["scene 2 overlaps", "scene 4 is small"],
    });
  });

  it("leaves a plain sentence alone", () => {
    expect(parseAgentText("Done. The new hook is in.")).toEqual({
      kind: "plain",
      items: ["Done. The new hook is in."],
    });
  });
});
