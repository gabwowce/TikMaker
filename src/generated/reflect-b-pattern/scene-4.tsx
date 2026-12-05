import { Beat } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "Faint Devil card behind: 'Familiar feels safe – even when it hurts.'";

export default function Scene({ durationInFrames }: CodeSceneProps) {
  return (
    <Beat
      durationInFrames={durationInFrames}
      ghost="the-devil"
      lines={[{ text: "Familiar feels *safe*", size: 116 }, { text: "even when it hurts.", size: 88 }]}
    />
  );
}
