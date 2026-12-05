import { Beat } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "Question II: 'Do you miss him, or the future he kept promising?' over a faint Lovers card.";

export default function Scene({ durationInFrames }: CodeSceneProps) {
  return (
    <Beat
      durationInFrames={durationInFrames}
      numeral="II"
      ghost="the-lovers"
      lines={[{ text: "Do you miss him,", size: 92 }, { text: "or the *future* he kept promising?", size: 104 }]}
    />
  );
}
