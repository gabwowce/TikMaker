import { Line, ReflectScene } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { Fan } from "./shared";

export const description = "A fan of seven gold-lined card backs swaying in candlelight under the line 'Pull a card. It's asking you something.'";

export default function Scene1({ durationInFrames }: CodeSceneProps) {
  return (
    <ReflectScene durationInFrames={durationInFrames} glowY={900}>
      <div style={{ position: "absolute", left: 130, top: 300, width: 770, display: "flex", justifyContent: "center" }}>
        {/* the hook is on screen from the first frame */}
        <Line text="Pull a card. *It's asking you something.*" at={-30} gap={2} size={108} width={770} />
      </div>
      <Fan cy={980} enterAt={-40} />
    </ReflectScene>
  );
}
