import { useCurrentFrame } from "remotion";
import { ease, Moment, onWord } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { Cafe, SLIPS, Slip, Waiter } from "./shared";

export const description = "On 'pay' three coins drop on the students' table and every slip gets a PAID stamp; on 'asks' the students look up at the waiter; '“what did *we order?*”'.";

export default function Scene4(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const pay = onWord(p, "pay", 8);
  const look = ease(frame, onWord(p, "asks", pay + 40) - 4, 12);
  return (
    <Moment p={p} phrase="“what did *we order?*”" on="what" size={96} y={250} keepIn stay={<><Cafe coins={ease(frame, pay - 2, 16)} look={look} /><Waiter /></>}>
      {SLIPS.map((s, i) => (
        <Slip key={i} {...s} stamp={ease(frame, pay + 8 + [2, 1, 0, 1, 2][i] * 4, 8)} />
      ))}
    </Moment>
  );
}
