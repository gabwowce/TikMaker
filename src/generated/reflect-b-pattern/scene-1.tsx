import { Line, ReflectScene } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { ThreeCards } from "./shared";

export const description = "Hook on screen from frame 0: 'Why you keep choosing the wrong people', three face-down cards in a row below.";

export default function Scene1({ durationInFrames }: CodeSceneProps) {
  return (
    <ReflectScene durationInFrames={durationInFrames} glowY={1000}>
      <div style={{ position: "absolute", left: 130, top: 300, width: 770, display: "flex", justifyContent: "center" }}>
        <Line text="Why you keep choosing *the wrong people*" at={-16} gap={2} size={112} width={770} />
      </div>
      <ThreeCards y={840} />
    </ReflectScene>
  );
}
