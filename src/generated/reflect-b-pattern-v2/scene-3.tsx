import { useCurrentFrame } from "remotion";
import { ease, Moment, onWord, TarotCard, useVideoFrame } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "Six of Cups (childhood) turns over; on 'learned': 'love, learned *early*'.";

export default function Scene3(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const vf = useVideoFrame();
  const flip = ease(frame, onWord(p, "first", 10), 24);
  const width = 420;
  return (
    <Moment p={p} phrase="love, learned *early*" on="learned" size={104} y={1150}>
      <div style={{ position: "absolute", left: 515 - width / 2, top: 290 + Math.sin(vf / 14) * 6 }}>
        <TarotCard id="six-of-cups" width={width} flip={flip} glow={0.25 + flip * 0.45} />
      </div>
    </Moment>
  );
}
