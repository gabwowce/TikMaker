import { interpolate, useCurrentFrame } from "remotion";
import { ease, Moment, onWord, Spot } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { BIG, BigCard } from "./shared";
import { SPILLED } from "./scene-4";

export const description = "The light glides from the spilled cups to the two cups still standing (lower right); on 'standing': 'two still *standing*'.";

const STANDING = { x: 0.8, y: 0.83 };

export default function Scene5(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const move = ease(frame, onWord(p, "two", 20) - 6, 30);
  return (
    <Moment
      p={p}
      phrase="two still *standing*"
      on="standing"
      size={92}
      y={1270}
      keepIn
      stay={
        <>
          <BigCard />
          <Spot
            card={BIG}
            x={interpolate(move, [0, 1], [SPILLED.x, STANDING.x])}
            y={interpolate(move, [0, 1], [SPILLED.y, STANDING.y])}
            radius={200}
          />
        </>
      }
    />
  );
}
