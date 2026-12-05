import { Beat } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "Question I, second half: '…or who you were when he was around?'";

export default function Scene({ durationInFrames }: CodeSceneProps) {
  return (
    <Beat
      durationInFrames={durationInFrames}
      numeral="I"
      ghost="the-moon"
      start={-20}
      lines={[{ text: "…or who *you* were when he was around?", size: 104 }]}
    />
  );
}
