import { useCurrentFrame } from "remotion";
import { ease, Moment, useVideoFrame } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { Head, LOOP, Slip } from "./shared";

export const description = "A head in profile draws itself; one open tab glows inside it, pulsing like a reminder; on 'open': 'a tab *left open*'.";

export default function Scene7(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const vf = useVideoFrame();
  const draw = ease(frame, 0, 34);
  const tab = ease(frame, 18, 16);
  const pulse = 0.5 + 0.5 * Math.sin(vf / 6);
  return (
    <Moment p={p} phrase="a tab *left open*" on="open" size={104} y={980} stay={<Head draw={draw} />} keepIn>
      <Slip x={LOOP.x} y={LOOP.y - LOOP.r} width={120} rot={-4} icon="heart" no={1} show={tab} style={{ boxShadow: `0 0 ${40 + 40 * pulse}px rgba(209,160,79,${0.3 + 0.35 * pulse})` }} />
    </Moment>
  );
}
