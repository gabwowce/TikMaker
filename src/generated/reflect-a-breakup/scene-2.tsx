import { Beat } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "Question I, first half: 'Do you miss him…' over a faint blurred Moon card.";

export default function Scene({ durationInFrames }: CodeSceneProps) {
  return (
    <Beat
      durationInFrames={durationInFrames}
      numeral="I"
      ghost="the-moon"
      lines={[{ text: "Do you miss *him…*", size: 120 }]}
    />
  );
}
