import { Beat } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "Cream: 'The pattern breaks with one question:' – rule – 'Who does this person remind me of?'";

export default function Scene({ durationInFrames }: CodeSceneProps) {
  return (
    <Beat
      durationInFrames={durationInFrames}
      tone="cream"
      lines={[
        { text: "The pattern breaks with one question:", size: 80 },
        { text: "*Who does this person remind me of?*", size: 112, rule: true },
      ]}
    />
  );
}
