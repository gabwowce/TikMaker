import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { useBrand, wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import {
  Background,
  BEZEL,
  Camera,
  TOP_BAND,
  clamp,
  COL,
  CX,
  Dock,
  FRAMES,
  Motif,
  Phone,
  PHONE_C,
  phoneSize,
  pop,
  prog,
  RED,
  Shot,
  Zones,
} from "./shared";

export const description =
  "On the frozen frame, TikTok's top bar slides down labelled 13% and its button column slides in from the right, both in red, then the first dock slot ticks green";

export default function Scene6({ words, durationInFrames }: CodeSceneProps) {
  const frame = useCurrentFrame();
  const c = useBrand();
  const topAt = wordFrame(words, "top", 47) - 4;
  const pctAt = wordFrame(words, "13", 55) - 2;
  const rightAt = wordFrame(words, "right", 99) - 4;
  const coversAt = wordFrame(words, "covers", 136) - 2;

  const { screenH, y } = PHONE_C;
  const { w } = phoneSize(screenH);
  const sw = (screenH * 9) / 16;
  const x = CX - w / 2;

  const top = prog(frame, topAt, 12);
  const right = prog(frame, rightAt, 12);
  const hot = interpolate(frame, [coversAt, coversAt + 5, coversAt + 24], [0, 1, 0.4], clamp);
  const pct = Math.min(pop(frame, pctAt, 11, 200), 1.1);
  const tick = prog(frame, coversAt + 4, 10);

  return (
    <AbsoluteFill>
      <Background color={COL.amber} y={560} fromY={560}>
        <Motif size={560} y={620}>
          13%
        </Motif>
      </Background>
      <Camera duration={durationInFrames} punchAt={coversAt}>
        <Phone
          x={x}
          y={y}
          screenH={screenH}
          glow={hot > 0.2 ? RED : COL.amber}
          style={{
            transform: `perspective(1200px) rotateY(${Math.sin(frame / 30) * 4 - 2}deg) rotateX(3deg)`,
            translate: `0px ${Math.sin(frame / 14) * 8}px`,
          }}
          src={
            <>
              <Shot src={FRAMES[4]} />
              <Zones
                w={sw}
                h={screenH}
                top={top}
                right={right}
                hotTop={hot}
                hotRight={hot}
              />
            </>
          }
        />
        {/* "13%" beside the band it measures */}
        <div
          style={{
            position: "absolute",
            left: 136,
            top: y + BEZEL + (screenH * TOP_BAND) / 2 - 46,
            width: 148,
            height: 92,
            borderRadius: 28,
            background: RED,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: c.fontUi,
            fontWeight: 800,
            fontSize: 54,
            color: "#fff",
            scale: `${pct}`,
            boxShadow: `0 0 34px ${RED}aa, 0 16px 36px rgba(0,0,0,0.45)`,
            rotate: "-4deg",
          }}
        >
          13%
        </div>
        <Dock done={[tick, 0, 0]} active={0} />
      </Camera>
    </AbsoluteFill>
  );
}
