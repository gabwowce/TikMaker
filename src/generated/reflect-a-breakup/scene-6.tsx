import { Beat } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "Cream payoff: 'If the answer is no, you don't miss him.' – a gold rule – 'You miss who you hoped he'd become.'";

export default function Scene({ durationInFrames }: CodeSceneProps) {
  return (
    <Beat
      durationInFrames={durationInFrames}
      tone="cream"
      lines={[
        { text: "If the answer is no, you don't miss him.", size: 88 },
        { text: "*You miss who you hoped he'd become.*", size: 108, rule: true },
      ]}
    />
  );
}
