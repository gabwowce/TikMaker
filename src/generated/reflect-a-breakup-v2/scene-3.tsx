import { ease, Line, Moment, onWord, TarotCard, useVideoFrame } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { useCurrentFrame } from "remotion";

export const description = "The Empress turns over (the self you liked); on 'who we were': 'who *you* were around them'.";

export default function Scene3(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const vf = useVideoFrame();
  const flip = ease(frame, onWord(p, "grieve", 10), 24);
  const width = 400;
  return (
    <Moment p={p}>
      <div style={{ position: "absolute", left: 515 - width / 2, top: 300 + Math.sin(vf / 14) * 6 }}>
        <TarotCard id="the-empress" width={width} flip={flip} glow={0.25 + flip * 0.45} />
      </div>
      <div style={{ position: "absolute", left: 130, top: 1060, width: 770, display: "flex", justifyContent: "center" }}>
        <Line text="who *you* were around them" at={onWord(p, "who", 40)} gap={3} size={88} width={770} />
      </div>
    </Moment>
  );
}
