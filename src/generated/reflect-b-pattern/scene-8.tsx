import { useCurrentFrame } from "remotion";
import { ease, Eyebrow, Line, ReflectScene, TarotCard, Wordmark } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { PATTERN_CARD } from "./shared";

export const description = "The Devil card on top with its question 'What am I attached to that isn't serving me?'; the Reflect wordmark below.";

export default function Scene8({ durationInFrames }: CodeSceneProps) {
  const frame = useCurrentFrame();
  const width = 260;
  const t = ease(frame, 0, 20);
  return (
    <ReflectScene durationInFrames={durationInFrames} glowY={600}>
      <div style={{ position: "absolute", left: 515 - width / 2, top: 270 + Math.sin(frame / 14) * 5, opacity: 0.6 + 0.4 * t }}>
        <TarotCard id={PATTERN_CARD} width={width} glow={0.45} />
      </div>
      <div style={{ position: "absolute", left: 130, top: 740, width: 770, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
        <Eyebrow text="the devil asks" at={2} />
        <Line text="What am I attached to that *isn't serving me?*" at={10} gap={4} size={88} width={770} />
      </div>
      <div style={{ position: "absolute", left: 130, top: 1160, width: 770, display: "flex", justifyContent: "center" }}>
        <Wordmark at={56} size={84} />
      </div>
    </ReflectScene>
  );
}
