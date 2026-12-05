import { useCurrentFrame } from "remotion";
import { CardBack, ease, Eyebrow, ReflectScene, Wordmark } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "One card back glowing in the middle; 'draw yours' above, the Reflect wordmark and its tagline below.";

export default function Scene7({ durationInFrames }: CodeSceneProps) {
  const frame = useCurrentFrame();
  const t = ease(frame, 0, 24);
  const width = 280;
  return (
    <ReflectScene durationInFrames={durationInFrames} glowY={640}>
      <div style={{ position: "absolute", left: 130, top: 300, width: 770, display: "flex", justifyContent: "center" }}>
        <Eyebrow text="draw yours" at={4} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 515 - width / 2,
          top: 420 + (1 - t) * 60 + Math.sin(frame / 14) * 6,
          opacity: t,
          filter: `drop-shadow(0 0 60px rgba(209,160,79,0.45))`,
        }}
      >
        <CardBack width={width} />
      </div>
      <div style={{ position: "absolute", left: 130, top: 1000, width: 770, display: "flex", justifyContent: "center" }}>
        <Wordmark at={14} size={130} />
      </div>
    </ReflectScene>
  );
}
