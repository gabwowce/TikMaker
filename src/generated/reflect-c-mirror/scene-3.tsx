import { useCurrentFrame } from "remotion";
import { ease, Line, ReflectScene, TarotCard } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { CARD, CARD_NAME } from "./shared";

export const description = "The card turns over in 3D: the real Rider–Waite Five of Cups, its name in serif beneath.";

export default function Scene3({ durationInFrames }: CodeSceneProps) {
  const frame = useCurrentFrame();
  const flip = ease(frame, 4, 26);
  const width = 470 + flip * 40;
  return (
    <ReflectScene durationInFrames={durationInFrames} glowY={700}>
      <div
        style={{
          position: "absolute",
          left: 515 - width / 2,
          top: 700 - (width * 1.714) / 2 + Math.sin(frame / 14) * 6,
        }}
      >
        <TarotCard id={CARD} width={width} flip={flip} glow={0.3 + flip * 0.5} />
      </div>
      <div style={{ position: "absolute", left: 130, top: 1190, width: 770, display: "flex", justifyContent: "center" }}>
        <Line text={CARD_NAME} at={28} gap={4} size={88} width={770} />
      </div>
    </ReflectScene>
  );
}
