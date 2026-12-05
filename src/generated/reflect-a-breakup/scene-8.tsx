import { useCurrentFrame } from "remotion";
import { ease, Line, ReflectScene, TarotCard, Wordmark } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "The Eight of Cups small on top; its question 'What am I staying in that no longer serves me?'; the Reflect wordmark arrives below.";

export default function Scene8({ durationInFrames }: CodeSceneProps) {
  const frame = useCurrentFrame();
  const width = 260;
  const t = ease(frame, 0, 20);
  return (
    <ReflectScene durationInFrames={durationInFrames} glowY={600}>
      <div style={{ position: "absolute", left: 515 - width / 2, top: 270 + Math.sin(frame / 14) * 5, opacity: 0.6 + 0.4 * t }}>
        <TarotCard id="eight-of-cups" width={width} glow={0.45} />
      </div>
      <div style={{ position: "absolute", left: 130, top: 760, width: 770, display: "flex", justifyContent: "center" }}>
        <Line text="What am I staying in that *no longer serves me?*" at={4} gap={4} size={88} width={770} />
      </div>
      <div style={{ position: "absolute", left: 130, top: 1130, width: 770, display: "flex", justifyContent: "center" }}>
        <Wordmark at={56} size={84} />
      </div>
    </ReflectScene>
  );
}
