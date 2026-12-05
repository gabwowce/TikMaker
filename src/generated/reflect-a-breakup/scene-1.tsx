import { useCurrentFrame } from "remotion";
import { CardBack, Eyebrow, Line, ReflectScene } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "Hook on screen from frame 0: 'ask yourself this – if you can't stop thinking about him', one card back floating face-down below.";

export default function Scene1({ durationInFrames }: CodeSceneProps) {
  const frame = useCurrentFrame();
  const width = 300;
  return (
    <ReflectScene durationInFrames={durationInFrames} glowY={1000}>
      <div style={{ position: "absolute", left: 130, top: 290, width: 770, display: "flex", flexDirection: "column", alignItems: "center", gap: 34 }}>
        <Eyebrow text="ask yourself this" at={-18} />
        <Line text="if you can't stop *thinking about him*" at={-16} gap={2} size={112} width={770} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 515 - width / 2,
          top: 820 + Math.sin(frame / 16) * 10,
          transform: `rotate(${-4 + Math.sin(frame / 30) * 1.5}deg)`,
          filter: "drop-shadow(0 0 50px rgba(209,160,79,0.35))",
        }}
      >
        <CardBack width={width} />
      </div>
    </ReflectScene>
  );
}
