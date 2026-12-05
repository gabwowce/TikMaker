import { Beat } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "Question III: 'Would you take him back exactly as he is today?' over a faint Three of Swords.";

export default function Scene({ durationInFrames }: CodeSceneProps) {
  return (
    <Beat
      durationInFrames={durationInFrames}
      numeral="III"
      ghost="three-of-swords"
      lines={[{ text: "Would you take him back *exactly as he is* today?", size: 104 }]}
    />
  );
}
