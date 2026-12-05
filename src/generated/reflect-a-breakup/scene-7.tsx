import { useCurrentFrame } from "remotion";
import { ease, Eyebrow, Line, ReflectScene, TarotCard } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "'The card for this' – a card turns over: the real Eight of Cups (a figure walking away), its name beneath.";

export default function Scene7({ durationInFrames }: CodeSceneProps) {
  const frame = useCurrentFrame();
  const flip = ease(frame, 8, 26);
  const width = 470;
  return (
    <ReflectScene durationInFrames={durationInFrames} glowY={760}>
      <div style={{ position: "absolute", left: 130, top: 280, width: 770, display: "flex", justifyContent: "center" }}>
        <Eyebrow text="the card for this" at={0} />
      </div>
      <div style={{ position: "absolute", left: 515 - width / 2, top: 360 + Math.sin(frame / 14) * 6 }}>
        <TarotCard id="eight-of-cups" width={width} flip={flip} glow={0.3 + flip * 0.5} />
      </div>
      <div style={{ position: "absolute", left: 130, top: 1210, width: 770, display: "flex", justifyContent: "center" }}>
        <Line text="Eight of Cups" at={30} size={88} width={770} />
      </div>
    </ReflectScene>
  );
}
