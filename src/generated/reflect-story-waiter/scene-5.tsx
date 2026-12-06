import { useCurrentFrame } from "remotion";
import { ease, Moment, onWord, R, SANS } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { Head, LOOP, Slip } from "./shared";

export const description = "A head in profile draws itself; on 'him' one slip with a heart appears inside it; on 'never' it glows, marked 'unpaid'; '*never paid*'.";

export default function Scene5(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const draw = ease(frame, 0, 34);
  const slip = ease(frame, onWord(p, "him", 14), 16);
  const never = ease(frame, onWord(p, "never", 60), 18);
  return (
    <Moment
      p={p}
      phrase="an order *never paid*"
      on="never"
      size={100}
      y={980}
      stay={
        <>
          <Head draw={draw} />
          <Slip x={LOOP.x} y={LOOP.y - LOOP.r} width={120} rot={-4} icon="heart" no={1} show={slip} style={{ boxShadow: `0 0 ${40 + 50 * never}px rgba(209,160,79,${0.3 + 0.4 * never})` }} />
        </>
      }
    >
      <div style={{ position: "absolute", left: LOOP.x - 100, top: LOOP.y - LOOP.r + 95, width: 200, textAlign: "center", fontFamily: SANS, fontSize: 24, letterSpacing: 6, color: R.goldSoft, opacity: never }}>
        UNPAID
      </div>
    </Moment>
  );
}
