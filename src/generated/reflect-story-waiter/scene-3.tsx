import { useCurrentFrame } from "remotion";
import { ease, Moment, onWord } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { SLIPS, Slip, Waiter } from "./shared";

export const description = "Same waiter and slips; on 'paid' the middle slip is stamped PAID and lifts away into the dark, on 'gone' the rest follow; 'paid. *gone.*'";

// the middle slip first, then the others outwards
const ORDER = [2, 1, 3, 0, 4];

export default function Scene3(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const paid = onWord(p, "paid", 20);
  const gone = onWord(p, "gone", paid + 25);
  return (
    <Moment p={p} phrase="paid. *gone.*" on="paid" size={112} y={250} keepIn stay={<Waiter />}>
      {SLIPS.map((s, i) => {
        const k = ORDER.indexOf(i);
        const at = k === 0 ? paid : gone + (k - 1) * 6;
        return <Slip key={i} {...s} stamp={ease(frame, at, 8)} gone={ease(frame, at + 12, 20)} />;
      })}
    </Moment>
  );
}
