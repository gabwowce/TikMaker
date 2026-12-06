import { useCurrentFrame } from "remotion";
import { ease, Moment, onWord, R, useVideoFrame } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { Boots } from "./shared";

export const description = "Cream: on 'spark' a heart outline bursts with a spark; on 'recognition' the same boots from the story appear faintly inside it: 'it's *recognition*'.";

export default function Scene9(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const vf = useVideoFrame();
  const spark = onWord(p, "spark", 6);
  const heart = ease(frame, spark - 6, 16);
  const burst = ease(frame, spark, 16);
  const rec = ease(frame, onWord(p, "recognition", 60) - 6, 24);
  return (
    <Moment p={p} tone="cream" phrase="it's *recognition*" on="recognition" size={120} y={1150}>
      <svg width={1080} height={1100} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <g opacity={(1 - burst) * (burst > 0 ? 1 : 0)}>
          {Array.from({ length: 10 }, (_, i) => {
            const a = (i / 10) * Math.PI * 2;
            const r1 = 290 + burst * 40;
            const r2 = r1 + 50;
            return <path key={i} d={`M${515 + Math.cos(a) * r1} ${620 + Math.sin(a) * r1} L${515 + Math.cos(a) * r2} ${620 + Math.sin(a) * r2}`} stroke={R.gold} strokeWidth={5} strokeLinecap="round" />;
          })}
        </g>
        <path
          transform={`translate(515 ${640 + Math.sin(vf / 16) * 6}) scale(${11 * (0.85 + 0.15 * heart)})`}
          d="M0 22 C-22 8 -26 -4 -22 -12 C-18 -22 -4 -22 0 -10 C4 -22 18 -22 22 -12 C26 -4 22 8 0 22 Z"
          fill="none"
          stroke={R.gold}
          strokeWidth={0.45}
          opacity={heart}
        />
        <g opacity={rec * 0.75} transform={`translate(515 ${620}) scale(0.42) translate(-515 -950)`}>
          <g style={{ filter: "none" }}>
            <Boots x={515} color={R.gold} />
          </g>
        </g>
      </svg>
    </Moment>
  );
}
