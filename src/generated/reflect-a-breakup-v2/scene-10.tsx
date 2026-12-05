import { interpolate, useCurrentFrame } from "remotion";
import { ease, Eyebrow, Line, Moment, onWord, TarotCard, useVideoFrame } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "'the card for this' – the Eight of Cups turns over; on 'asks' it rises and its question appears: 'what am I *staying in*?'";

export default function Scene10(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const vf = useVideoFrame();
  const flip = ease(frame, onWord(p, "eight", 20) - 6, 24);
  const asks = onWord(p, "asks", 70);
  const up = ease(frame, asks - 4, 22);
  const width = interpolate(up, [0, 1], [480, 300]);
  const top = interpolate(up, [0, 1], [380, 300]);
  return (
    <Moment p={p}>
      <div style={{ position: "absolute", left: 130, top: 290, width: 770, display: "flex", justifyContent: "center", opacity: 1 - up }}>
        <Eyebrow text="the card for this" at={2} />
      </div>
      <div style={{ position: "absolute", left: 515 - width / 2, top: top + Math.sin(vf / 14) * 6 }}>
        <TarotCard id="eight-of-cups" width={width} flip={flip} glow={0.25 + flip * 0.45} />
      </div>
      <div style={{ position: "absolute", left: 130, top: 900, width: 770, display: "flex", justifyContent: "center" }}>
        <Line text="what am I *staying in?*" at={onWord(p, "staying", asks + 20)} gap={3} size={104} width={770} />
      </div>
    </Moment>
  );
}
