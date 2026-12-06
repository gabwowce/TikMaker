import { useCurrentFrame } from "remotion";
import { ease, Eyebrow, Moment, onWord, useVideoFrame } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { Head, LOOP_FROM, loopAngle, Pulse, Slip } from "./shared";
import { Loop } from "./scene-8";

export const description = "'2011'; the heart tab still circling; on 'plan' a plan note lands beside the head, the tab slows to a stop at the top and the loop closes into a full glowing ring; on 'plan': 'the moment you *make a plan*'.";

export default function Scene9(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const vf = useVideoFrame();
  const planAt = onWord(p, "plan", 100);
  const planVf = (p.startFrame ?? 0) + planAt;
  const at = loopAngle(Math.min(vf, planVf), LOOP_FROM);
  // after "plan" it glides on to the next top of the circle and rests
  const target = Math.ceil((at + 90 + 90) / 360) * 360 - 90;
  const settle = ease(frame, planAt, 34);
  const angle = vf < planVf ? at : at + (target - at) * settle;
  const note = ease(frame, planAt - 6, 16);
  const quiet = ease(frame, onWord(p, "quiet", planAt - 40) - 4, 30);
  const wild = 1 - 0.6 * quiet - 0.4 * settle;
  return (
    <Moment p={p} phrase="the moment you *make a plan*" on="plan" size={96} y={1130} keepIn stay={<Head />}>
      <div style={{ position: "absolute", left: 130, top: 230, width: 770, display: "flex", justifyContent: "center" }}>
        <Eyebrow text="a study · 2011" at={onWord(p, "twenty", 4)} />
      </div>
      <Loop angle={angle} closed={settle} />
      <Pulse y={920} wild={wild} phase={vf / 3} show={ease(frame, 4, 14)} />
      <Slip x={790} y={330} width={110} rot={8} icon="bread" no={2} show={note} stamp={note} stampText="PLAN" />
    </Moment>
  );
}
