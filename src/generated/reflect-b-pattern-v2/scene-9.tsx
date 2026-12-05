import { interpolate, useCurrentFrame } from "remotion";
import { ease, Eyebrow, getCard, Line, Moment, onWord, R, SANS, TarotCard, useVideoFrame } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { PATTERN_CARD } from "./shared";

export const description = "The Devil turns over; on 'attachment' its keywords appear as small gold words; on 'asks' it rises and its question: 'what am I *holding on to?*'";

export default function Scene9(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const vf = useVideoFrame();
  const flip = ease(frame, onWord(p, "devil", 16) - 6, 24);
  const kw = ease(frame, onWord(p, "attachment", 80) - 4, 16);
  const asks = onWord(p, "asks", 130);
  const up = ease(frame, asks - 4, 22);
  const width = interpolate(up, [0, 1], [460, 300]);
  const card = getCard(PATTERN_CARD);
  return (
    <Moment p={p}>
      <div style={{ position: "absolute", left: 515 - width / 2, top: interpolate(up, [0, 1], [330, 280]) + Math.sin(vf / 14) * 6 }}>
        <TarotCard id={PATTERN_CARD} width={width} flip={flip} glow={0.25 + flip * 0.45} />
      </div>
      <div style={{ position: "absolute", left: 130, top: 1150, width: 770, display: "flex", justifyContent: "center", gap: 26, opacity: kw * (1 - up) }}>
        {card.keywords.slice(0, 3).map((k) => (
          <span key={k} style={{ fontFamily: SANS, fontSize: 26, letterSpacing: "0.3em", textTransform: "uppercase", color: R.gold }}>{k}</span>
        ))}
      </div>
      <div style={{ position: "absolute", left: 130, top: 860, width: 770, display: "flex", flexDirection: "column", alignItems: "center", gap: 28, opacity: up }}>
        <Eyebrow text="it asks" at={asks} />
        <Line text="what am I *holding on to?*" at={onWord(p, "holding", asks + 20)} gap={3} size={100} width={770} />
      </div>
    </Moment>
  );
}
