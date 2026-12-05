import { useCurrentFrame } from "remotion";
import { ease, Moment, onWord, R, useVideoFrame } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "Cream: a small gold spark flickers; on 'spark': 'catch the *spark*'.";

export default function Scene7(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const vf = useVideoFrame();
  const t = ease(frame, onWord(p, "spark", 40) - 10, 14);
  const flick = 0.75 + 0.25 * Math.sin(vf / 3) * Math.sin(vf / 5);
  return (
    <Moment p={p} tone="cream" phrase="catch the *spark*" on="catch" size={116} y={960} lightOut={false}>
      <svg width={260} height={260} viewBox="-50 -50 100 100" style={{ position: "absolute", left: 515 - 130, top: 470, opacity: t * flick, transform: `scale(${0.6 + t * 0.4 + Math.sin(vf / 6) * 0.04})` }}>
        <path d="M0 -44 C4 -10 10 -4 44 0 C10 4 4 10 0 44 C-4 10 -10 4 -44 0 C-10 -4 -4 -10 0 -44Z" fill="#B8862F" />
        <circle r={10} fill={R.goldSoft} />
      </svg>
    </Moment>
  );
}
