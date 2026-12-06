import { useCurrentFrame } from "remotion";
import { ease, Moment, onWord, R, useVideoFrame } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { Head, LOOP, Slip } from "./shared";

export const description = "The same head; the heart slip starts circling an open gold loop inside it, round and round; 'again, and *again*'.";

export default function Scene6(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const vf = useVideoFrame();
  const go = ease(frame, 4, 30);
  // the angle runs on, slowly gathering speed; it starts at the top
  const angle = -90 + Math.max(0, frame - 4) * 4.2 * go;
  const a = (angle * Math.PI) / 180;
  const x = LOOP.x + LOOP.r * Math.cos(a);
  const y = LOOP.y + LOOP.r * Math.sin(a);
  const ring = ease(frame, 2, 20);
  const c = 2 * Math.PI * LOOP.r;
  return (
    <Moment
      p={p}
      phrase="again, and *again*"
      on="again"
      size={104}
      y={980}
      keepIn
      stay={<Head />}
    >
      <svg width={1080} height={1000} style={{ position: "absolute", left: 0, top: 0 }}>
        <circle
          cx={LOOP.x}
          cy={LOOP.y}
          r={LOOP.r}
          fill="none"
          stroke={R.gold}
          strokeOpacity={0.55 * ring}
          strokeWidth={3}
          strokeDasharray={`${c * 0.92} ${c}`}
          transform={`rotate(${angle + 20} ${LOOP.x} ${LOOP.y})`}
          style={{ filter: "drop-shadow(0 0 10px rgba(230,201,148,0.6))" }}
        />
      </svg>
      <Slip x={x} y={y} width={120} rot={-4 + Math.sin(vf / 9) * 4} icon="heart" no={1} style={{ boxShadow: "0 0 80px rgba(209,160,79,0.6)" }} />
    </Moment>
  );
}
