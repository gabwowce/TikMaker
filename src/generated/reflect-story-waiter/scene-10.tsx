import { useCurrentFrame } from "remotion";
import { ease, Moment, onWord, R, useVideoFrame } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { Slip } from "./shared";

export const description = "Cream: on 'his' a chat bubble with typing dots appears above the heart slip, then fades away; on 'own' a gold CLOSED stamp lands on the slip; 'your *own ending*'.";

export default function Scene10(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const vf = useVideoFrame();
  const his = onWord(p, "his", 10);
  const own = onWord(p, "own", his + 40);
  const bubble = ease(frame, his - 4, 10) * (1 - ease(frame, own - 14, 12));
  const stamp = ease(frame, own - 2, 10);
  return (
    <Moment p={p} tone="cream" phrase="your *own ending*" on="own" size={116} y={1080}>
      <div style={{ position: "absolute", left: 300, top: 270, width: 230, height: 96, borderRadius: 48, background: R.ink, opacity: bubble * 0.85, transform: `scale(${0.8 + 0.2 * bubble})`, display: "flex", alignItems: "center", justifyContent: "center", gap: 16 }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ width: 18, height: 18, borderRadius: 9, background: R.cream, opacity: 0.4 + 0.6 * Math.max(0, Math.sin(vf / 4 - i)) }} />
        ))}
      </div>
      <Slip x={515} y={640 + Math.sin(vf / 16) * 6} width={280} rot={-3} icon="heart" no={1} stamp={stamp} stampText="CLOSED" />
    </Moment>
  );
}
