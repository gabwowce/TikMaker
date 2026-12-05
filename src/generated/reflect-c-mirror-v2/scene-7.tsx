import { Eyebrow, Line, Moment, onWord, TarotCard, useVideoFrame } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { CARD } from "./shared";

export const description = "The card small on top; 'it asks you'; on their words its two questions: 'what loss am I *still mourning?*' and 'what am I not *turning to see?*'";

export default function Scene7(p: CodeSceneProps) {
  const vf = useVideoFrame();
  const width = 280;
  return (
    <Moment p={p}>
      <div style={{ position: "absolute", left: 515 - width / 2, top: 270 + Math.sin(vf / 14) * 5 }}>
        <TarotCard id={CARD} width={width} glow={0.45} />
      </div>
      <div style={{ position: "absolute", left: 130, top: 790, width: 770, display: "flex", flexDirection: "column", alignItems: "center", gap: 34 }}>
        <Eyebrow text="it asks you" at={onWord(p, "asks", 6)} />
        <Line text="what loss am I *still mourning?*" at={onWord(p, "loss", 20)} gap={3} size={80} width={770} />
        <Line text="what am I not *turning to see?*" at={onWord(p, "turning", 70) - 10} gap={3} size={80} width={770} />
      </div>
    </Moment>
  );
}
