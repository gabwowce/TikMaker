import { useCurrentFrame } from "remotion";
import { ease, Line, ReflectScene } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { ThreeCards } from "./shared";

export const description = "The three cards turn over one by one – all three are the same card, The Devil. 'It's a pattern.'";

export default function Scene3({ durationInFrames }: CodeSceneProps) {
  const frame = useCurrentFrame();
  const flip = ease(frame, 2, 44);
  return (
    <ReflectScene durationInFrames={durationInFrames} glowY={760}>
      <ThreeCards y={360} flip={flip} width={250} />
      <div style={{ position: "absolute", left: 130, top: 1000, width: 770, display: "flex", justifyContent: "center" }}>
        <Line text="It's a *pattern.*" at={46} gap={5} size={128} width={770} />
      </div>
    </ReflectScene>
  );
}
