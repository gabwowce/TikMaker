import { useCurrentFrame } from "remotion";
import { ease, Moment, onWord } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { SLIPS, Slip, Waiter } from "./shared";

export const description = "The waiter stays; from 'order' five slips pop up around his head one by one; on 'every': 'every detail. *no notes.*'";

export default function Scene3(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const start = onWord(p, "order", 10);
  return (
    <Moment p={p} phrase="every detail. *no notes.*" on="every" size={92} y={250} keepIn stay={<Waiter />}>
      {SLIPS.map((s, i) => (
        <Slip key={i} {...s} show={ease(frame, start + i * 9, 14)} />
      ))}
    </Moment>
  );
}
