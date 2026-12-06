import { useCurrentFrame } from "remotion";
import { ease, Moment, onWord } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { SLIPS, Slip, Waiter } from "./shared";

export const description = "The stamped slips lift away into the dark; the waiter's face goes blank with a question mark; on 'gone': '*simply gone.*'";

export default function Scene5(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const blank = ease(frame, onWord(p, "idea", 10) - 6, 14);
  return (
    <Moment p={p} phrase="*simply gone.*" on="gone" size={112} y={250} keepIn stay={<Waiter blank={blank} />}>
      {SLIPS.map((s, i) => (
        <Slip key={i} {...s} stamp={1} gone={ease(frame, 2 + [2, 1, 0, 1, 2][i] * 5, 22)} />
      ))}
    </Moment>
  );
}
