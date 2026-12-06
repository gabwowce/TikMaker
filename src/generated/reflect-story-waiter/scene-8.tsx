import { useCurrentFrame } from "remotion";
import { ease, Moment, R, SANS, useVideoFrame } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { Head, LOOP, Slip, loopAngle } from "./shared";

export const description = "The same head; the heart tab starts circling an open gold loop, round and round; on 'again': 'again, and *again*'.";

export function Loop({ angle, closed = 0, ring = 1 }: { angle: number; closed?: number; ring?: number }) {
  const c = 2 * Math.PI * LOOP.r;
  const vf = useVideoFrame();
  const a = (angle * Math.PI) / 180;
  return (
    <>
      <svg width={1080} height={1000} style={{ position: "absolute", left: 0, top: 0 }}>
        <circle
          cx={LOOP.x}
          cy={LOOP.y}
          r={LOOP.r}
          fill="none"
          stroke={R.gold}
          strokeOpacity={(0.55 + 0.35 * closed) * ring}
          strokeWidth={3 + closed}
          strokeDasharray={`${c * (0.9 + 0.1 * closed)} ${c}`}
          transform={`rotate(${angle + 18} ${LOOP.x} ${LOOP.y})`}
          style={{ filter: "drop-shadow(0 0 10px rgba(230,201,148,0.6))" }}
        />
      </svg>
      <Slip
        x={LOOP.x + LOOP.r * Math.cos(a)}
        y={LOOP.y + LOOP.r * Math.sin(a)}
        width={120}
        rot={-4 + Math.sin(vf / 9) * 4 * (1 - closed)}
        icon="heart"
        no={1}
        style={{ boxShadow: "0 0 70px rgba(209,160,79,0.55)" }}
      />
    </>
  );
}

export default function Scene8(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const vf = useVideoFrame();
  const angle = loopAngle(vf, p.startFrame ?? 0);
  const laps = Math.floor((angle + 90) / 360) + 1;
  return (
    <Moment p={p} phrase="again, and *again*" on="again" size={104} y={980} keepIn stay={<Head />}>
      <Loop angle={angle} ring={ease(frame, 2, 18)} />
      <div style={{ position: "absolute", left: 700, top: 330, fontFamily: SANS, fontSize: 34, letterSpacing: 4, color: R.goldSoft, opacity: ease(frame, 14, 12) }}>
        replay ×{laps}
      </div>
    </Moment>
  );
}
