import { useCurrentFrame } from "remotion";
import { ease, Moment, onWord, R, useVideoFrame } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { Head, LOOP, Slip } from "./shared";

export const description = "A head draws itself; on 'anything' small open tabs pop up all over it; on 'reminding' each one pings with a gold dot; on 'drop' the others fade and only the heart tab stays: 'a tab *left open*'.";

const OTHERS = [
  { x: 330, y: 560, rot: -8, icon: "cup" as const },
  { x: 600, y: 500, rot: 7, icon: "wine" as const },
  { x: 420, y: 680, rot: 4, icon: "bread" as const },
  { x: 620, y: 650, rot: -5, icon: "cake" as const },
];

export default function Scene7(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const vf = useVideoFrame();
  const draw = ease(frame, 0, 26);
  const heart = ease(frame, 10, 14);
  const any = onWord(p, "anything", 30);
  const remind = onWord(p, "reminding", any + 30);
  const drop = ease(frame, onWord(p, "drop", remind + 30), 16);
  const pulse = 0.5 + 0.5 * Math.sin(vf / 6);
  return (
    <Moment p={p} phrase="a tab *left open*" on="open" size={104} y={980} stay={<Head draw={draw} />} keepIn>
      {OTHERS.map((o, i) => {
        const show = ease(frame, any + i * 4, 10) * (1 - drop);
        const ping = frame > remind + i * 6 ? 0.5 + 0.5 * Math.sin((frame - remind - i * 6) / 3) : 0;
        return (
          <Slip key={i} x={o.x} y={o.y} width={90} rot={o.rot} icon={o.icon} no={i + 2} show={show}>
            {ping > 0 ? <div style={{ position: "absolute", right: -10, top: -10, width: 26, height: 26, borderRadius: 13, background: R.gold, boxShadow: `0 0 ${10 + 16 * ping}px ${R.gold}` }} /> : null}
          </Slip>
        );
      })}
      <Slip x={LOOP.x} y={LOOP.y - LOOP.r} width={120} rot={-4} icon="heart" no={1} show={heart} style={{ boxShadow: `0 0 ${40 + 40 * pulse}px rgba(209,160,79,${0.3 + 0.35 * pulse})` }} />
    </Moment>
  );
}
