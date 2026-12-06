import { useCurrentFrame } from "remotion";
import { ease, Moment, onWord } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { Cafe, Notepad, SLIPS, Slip, Tick, Waiter } from "./shared";

export const description = "Slips pop up around the waiter's head from 'order'; on 'writes' a notepad appears and is crossed out on 'nothing'; on 'every' gold ticks land on the slips one by one: 'every detail. *no notes.*'";

export default function Scene3(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const start = onWord(p, "order", 10);
  const pad = onWord(p, "writes", start + 30);
  const ticks = onWord(p, "every", pad + 30);
  return (
    <Moment p={p} phrase="every detail. *no notes.*" on="every" size={92} y={250} keepIn stay={<><Cafe /><Waiter /></>}>
      {SLIPS.map((s, i) => (
        <Slip key={i} {...s} show={ease(frame, start + i * 5, 12)} />
      ))}
      <Notepad x={810} y={1080} show={ease(frame, pad - 4, 10) * (1 - ease(frame, ticks + 20, 14))} cross={ease(frame, onWord(p, "nothing", pad + 10), 10)} />
      {SLIPS.map((s, i) => (
        <Tick key={i} x={s.x + 50} y={s.y - 70} t={ease(frame, ticks + i * 5, 10)} size={22} />
      ))}
    </Moment>
  );
}
