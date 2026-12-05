import { Beat } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "'And calm people feel… boring.'";

export default function Scene({ durationInFrames }: CodeSceneProps) {
  return (
    <Beat
      durationInFrames={durationInFrames}
      ghost="two-of-cups"
      lines={[{ text: "And calm people feel…", size: 96 }, { text: "*boring.*", size: 150 }]}
    />
  );
}
