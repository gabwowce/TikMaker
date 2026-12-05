import { interpolate, useCurrentFrame } from "remotion";
import { ease, Line, R, ReflectScene, TarotCard } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { CARD } from "./shared";

export const description = "The camera moves into the card's lower right: the two cups still standing behind the figure glow gold. 'Two cups are still standing behind you.'";

// The two standing cups in the scan: fractions of the card's width/height.
const CUPS = { x: 0.8, y: 0.83 };

export default function Scene5({ durationInFrames }: CodeSceneProps) {
  const frame = useCurrentFrame();
  const zoom = ease(frame, 0, 40);
  const width = 560;
  const height = width * 1.714;
  const scale = interpolate(zoom, [0, 1], [1, 1.9]);
  // keep the cups at the frame's x 515, y 640 as it zooms
  const cupsX = width * CUPS.x;
  const cupsY = height * CUPS.y;
  const left = interpolate(zoom, [0, 1], [515 - width / 2, 515 - cupsX * scale]);
  const top = interpolate(zoom, [0, 1], [640 - height / 2, 640 - cupsY * scale]);
  const ring = ease(frame, 30, 24);
  return (
    <ReflectScene durationInFrames={durationInFrames} glowY={640}>
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <div style={{ position: "absolute", left, top, transform: `scale(${scale})`, transformOrigin: "0 0" }}>
          <TarotCard id={CARD} width={width} glow={0.2} />
        </div>
        {/* candle glow on the two cups */}
        <div
          style={{
            position: "absolute",
            left: 515 - 260,
            top: 640 - 260,
            width: 520,
            height: 520,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${R.goldSoft}55 0%, transparent 62%)`,
            opacity: ring * (0.75 + 0.25 * Math.sin(frame / 10)),
            mixBlendMode: "screen",
          }}
        />
        {/* the rest of the frame darkens so only the cups and the words remain */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(circle at 515px 640px, transparent 22%, ${R.night}EE 58%)`,
            opacity: ring,
          }}
        />
      </div>
      <div style={{ position: "absolute", left: 130, top: 1000, width: 770, display: "flex", justifyContent: "center" }}>
        <Line text="Two cups are still standing *behind you.*" at={34} gap={5} size={92} width={770} />
      </div>
    </ReflectScene>
  );
}
