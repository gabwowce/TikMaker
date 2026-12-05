import { Beat } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "Two lines: 'If love once meant earning attention,' then 'chaos feels like chemistry.'";

export default function Scene({ durationInFrames }: CodeSceneProps) {
  return (
    <Beat
      durationInFrames={durationInFrames}
      ghost="the-devil"
      lines={[{ text: "If love once meant *earning* attention,", size: 92 }, { text: "chaos feels like chemistry.", size: 92 }]}
    />
  );
}
