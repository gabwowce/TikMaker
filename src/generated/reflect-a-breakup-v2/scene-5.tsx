import { useCurrentFrame } from "remotion";
import { ease, Moment, onWord, R, useVideoFrame } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "A thin gold circle draws itself and stops just short of closing, the gap glowing; on 'open': 'an *open loop*'.";

export default function Scene5(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const vf = useVideoFrame();
  const draw = ease(frame, 6, Math.max(30, onWord(p, "unfinished", 40) - 6)) * 0.9;
  const r = 230;
  const c = 2 * Math.PI * r;
  const gapAngle = -90 + 360 * draw;
  const gx = 515 + r * Math.cos((gapAngle * Math.PI) / 180);
  const gy = 620 + r * Math.sin((gapAngle * Math.PI) / 180);
  const pulse = 0.6 + 0.4 * Math.sin(vf / 8);
  return (
    <Moment p={p} phrase="an *open loop*" on="open" size={118} y={1060}>
      <svg width={1080} height={1300} style={{ position: "absolute", left: 0, top: 0 }}>
        <circle cx={515} cy={620} r={r} fill="none" stroke={R.gold} strokeOpacity={0.12} strokeWidth={2} />
        <circle
          cx={515}
          cy={620}
          r={r}
          fill="none"
          stroke={R.goldSoft}
          strokeWidth={3}
          strokeLinecap="round"
          strokeDasharray={`${c * draw} ${c}`}
          transform="rotate(-90 515 620)"
          style={{ filter: "drop-shadow(0 0 12px rgba(230,201,148,0.6))" }}
        />
        {draw > 0.02 ? <circle cx={gx} cy={gy} r={7} fill={R.goldSoft} opacity={pulse} style={{ filter: "drop-shadow(0 0 16px #E6C994)" }} /> : null}
      </svg>
    </Moment>
  );
}
