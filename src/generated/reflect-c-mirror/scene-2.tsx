import { useCurrentFrame } from "remotion";
import { ease, Eyebrow, ReflectScene } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { Fan } from "./shared";

export const description = "The middle card lifts out of the fan with a gold glow; the others fall away. 'Your card' above it.";

export default function Scene2({ durationInFrames }: CodeSceneProps) {
  const frame = useCurrentFrame();
  const pulled = ease(frame, 6, 40);
  return (
    <ReflectScene durationInFrames={durationInFrames} glowY={760}>
      <div style={{ position: "absolute", left: 130, top: 290, width: 770, display: "flex", justifyContent: "center" }}>
        <Eyebrow text="your card" at={20} />
      </div>
      <Fan cy={980} pulled={pulled} enterAt={-40} />
    </ReflectScene>
  );
}
