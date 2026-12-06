import { useCurrentFrame } from "remotion";
import { ease, Moment, onWord } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { Cafe, SLIPS, Slip, Waiter } from "./shared";

export const description = "On 'idea' the waiter's face goes blank with a question mark; the stamped slips lift away into the dark; on 'gone': '*simply gone.*'";

export default function Scene5(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const blank = ease(frame, onWord(p, "idea", 10) - 6, 10);
  const go = onWord(p, "paid", 30);
  return (
    <Moment p={p} phrase="*simply gone.*" on="gone" size={112} y={250} keepIn stay={<><Cafe coins={1} look={1} /><Waiter blank={blank} /></>}>
      {SLIPS.map((s, i) => (
        <Slip key={i} {...s} stamp={1} gone={ease(frame, go + [2, 1, 0, 1, 2][i] * 5, 22)} />
      ))}
    </Moment>
  );
}
