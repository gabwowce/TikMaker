import { useCurrentFrame } from "remotion";
import { ease, Moment, onWord } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { SLIPS, Slip, Waiter } from "./shared";

export const description = "Same waiter and slips; on 'pay' each slip gets a gold PAID stamp; on 'what': '“what did *we order?*”'.";

export default function Scene4(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const pay = onWord(p, "pay", 8);
  return (
    <Moment p={p} phrase="“what did *we order?*”" on="what" size={96} y={250} keepIn stay={<Waiter />}>
      {SLIPS.map((s, i) => (
        <Slip key={i} {...s} stamp={ease(frame, pay + [2, 1, 0, 1, 2][i] * 5, 8)} />
      ))}
    </Moment>
  );
}
