import { useCurrentFrame } from "remotion";
import { ease, Moment, onWord } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { SLIPS, Slip, Waiter } from "./shared";

export const description = "The waiter stays; on 'every' five order slips pop up around his head one by one; 'every order. *no notes.*'";

export default function Scene2(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const start = onWord(p, "every", 10);
  return (
    <Moment p={p} phrase="every order. *no notes.*" on="without" size={92} y={250} keepIn stay={<Waiter />}>
      {SLIPS.map((s, i) => (
        <Slip key={i} {...s} show={ease(frame, start + i * 7, 14)} />
      ))}
    </Moment>
  );
}
