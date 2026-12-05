import { Line, ReflectScene, Rule } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "Cream scene, nothing but the line 'Not a prediction. A mirror.' with a thin gold rule between.";

export default function Scene6({ durationInFrames }: CodeSceneProps) {
  return (
    <ReflectScene durationInFrames={durationInFrames} tone="cream" glowY={760}>
      <div style={{ position: "absolute", left: 130, top: 560, width: 770, display: "flex", flexDirection: "column", alignItems: "center", gap: 44 }}>
        <Line text="Not a prediction." at={2} gap={4} size={100} tone="cream" width={770} />
        <Rule at={16} width={260} />
        <Line text="*A mirror.*" at={22} gap={4} size={140} tone="cream" width={770} />
      </div>
    </ReflectScene>
  );
}
