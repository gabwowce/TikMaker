import { interpolate, useCurrentFrame } from "remotion";
import { Eyebrow, GhostCard, Line, ReflectScene, TarotCard } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { CARD } from "./shared";

export const description = "The card small at the top, floating; below it the card's question in serif: 'What loss am I still mourning?'";

export default function Scene4({ durationInFrames }: CodeSceneProps) {
  const frame = useCurrentFrame();
  const width = 300;
  return (
    <ReflectScene durationInFrames={durationInFrames} glowY={560} behind={<GhostCard id={CARD} opacity={0.07} y={900} />}>
      <div
        style={{
          position: "absolute",
          left: 515 - width / 2,
          top: 290 + Math.sin(frame / 14) * 6,
          transform: `rotate(${interpolate(Math.sin(frame / 40), [-1, 1], [-1.5, 1.5])}deg)`,
        }}
      >
        <TarotCard id={CARD} width={width} glow={0.5} />
      </div>
      <div style={{ position: "absolute", left: 130, top: 860, width: 770, display: "flex", flexDirection: "column", alignItems: "center", gap: 36 }}>
        <Eyebrow text="it asks you" at={4} />
        <Line text="What loss am I *still mourning?*" at={12} gap={5} size={104} width={770} />
      </div>
    </ReflectScene>
  );
}
