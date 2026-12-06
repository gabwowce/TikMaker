import { useCurrentFrame } from "remotion";
import { ease, Moment, onWord, useVideoFrame } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { Slip } from "./shared";

export const description = "Cream: the heart slip, large and still; on 'own' a gold CLOSED stamp lands on it; 'your *own ending*'.";

export default function Scene10(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const vf = useVideoFrame();
  const stamp = ease(frame, onWord(p, "own", 50) - 2, 10);
  return (
    <Moment p={p} tone="cream" phrase="your *own ending*" on="own" size={116} y={1080}>
      <Slip x={515} y={600 + Math.sin(vf / 16) * 6} width={280} rot={-3} icon="heart" no={1} stamp={stamp} stampText="CLOSED" />
    </Moment>
  );
}
