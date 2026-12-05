import { useCurrentFrame } from "remotion";
import { ease, Moment, onWord, Spot } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { BIG, BigCard } from "./shared";

export const description = "Candlelight falls on the three spilled cups (lower left of the card), the rest dims; on 'spilled': 'three *spilled* cups'.";

export const SPILLED = { x: 0.22, y: 0.84 };

export default function Scene4(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const light = ease(frame, onWord(p, "spilled", 20) - 10, 20);
  return (
    <Moment
      p={p}
      phrase="three *spilled* cups"
      on="spilled"
      size={92}
      y={1270}
      keepIn
      keepOut
      stay={
        <>
          <BigCard />
          <Spot card={BIG} x={SPILLED.x} y={SPILLED.y} radius={200} amount={light} />
        </>
      }
    />
  );
}
