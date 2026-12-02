import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { LIGHT_TEXT, useBrand, wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import {
  Background,
  Camera,
  CheckIcon,
  clamp,
  COL,
  Dock,
  EASE,
  glass,
  GREEN,
  Motif,
  pop,
  prog,
  RED,
} from "./shared";

export const description =
  "Light scene: a big caption chip stands next to a ruler marked at one third; a tiny word beside it grows past the one-third line, turns green, and the second dock slot ticks";

export default function Scene7({ words, durationInFrames }: CodeSceneProps) {
  const frame = useCurrentFrame();
  const c = useBrand();
  const growAt = wordFrame(words, "smaller", 32) - 2;
  const thirdAt = wordFrame(words, "third", 49);
  const tickAt = wordFrame(words, "caption", 63) - 2;

  const CAP = 112; // caption font size
  const THIRD = CAP / 3;
  const grow = interpolate(frame, [growAt, thirdAt + 8], [0, 1], { ...clamp, easing: EASE });
  const small = interpolate(grow, [0, 1], [16, 58]);
  const passed = small >= THIRD;
  const tone = passed ? GREEN : RED;
  const ok = passed ? Math.min(pop(frame, thirdAt + 2), 1.1) : 0;
  const tick = prog(frame, tickAt, 10);
  const enter = prog(frame, 0, 20);

  const baseline = 668; // y of the shared baseline
  const cardTop = 300;

  return (
    <AbsoluteFill>
      <Background color={COL.purple} light y={560} fromY={560}>
        <Motif light size={760} y={620}>
          ⅓
        </Motif>
      </Background>
      <Camera duration={durationInFrames} punchAt={thirdAt + 2}>
        <div
          style={{
            position: "absolute",
            left: 130,
            top: cardTop,
            width: 770,
            height: 610,
            ...glass(true, 56),
            boxShadow: "0 20px 50px rgba(20,30,60,0.12), 0 0 80px rgba(139,92,246,0.18)",
            transform: `perspective(1200px) rotateY(${interpolate(enter, [0, 1], [-8, 0]) + Math.sin(frame / 30) * 2.5}deg) rotateX(${interpolate(enter, [0, 1], [6, 2])}deg)`,
            translate: `0px ${Math.sin(frame / 14) * 8}px`,
          }}
        >
          {/* the one-third line across the card */}
          <div
            style={{
              position: "absolute",
              left: 40,
              right: 40,
              top: baseline - cardTop - THIRD,
              borderTop: `4px dashed ${passed ? GREEN : "rgba(139,92,246,0.7)"}`,
            }}
          />
          {/* the ruler */}
          <div
            style={{
              position: "absolute",
              left: 48,
              top: baseline - cardTop - CAP,
              width: 30,
              height: CAP,
              borderRadius: 8,
              background: "linear-gradient(180deg, rgba(139,92,246,0.25), rgba(139,92,246,0.5))",
              border: `3px solid ${COL.purple}`,
              boxSizing: "border-box",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 36,
              top: baseline - cardTop - CAP - 76,
              fontFamily: c.fontUi,
              fontWeight: 800,
              fontSize: 48,
              color: COL.purple,
            }}
          >
            ⅓
          </div>
          {/* the caption chip */}
          <div
            style={{
              position: "absolute",
              left: 104,
              top: baseline - cardTop - CAP - 26,
              height: CAP + 52,
              padding: "0 30px",
              borderRadius: 30,
              background: LIGHT_TEXT,
              display: "flex",
              alignItems: "flex-end",
              paddingBottom: 26,
              boxSizing: "border-box",
              fontFamily: c.fontUi,
              fontWeight: 800,
              fontSize: CAP,
              lineHeight: 1,
              letterSpacing: "-0.02em",
              color: "#fff",
              boxShadow: "0 16px 40px rgba(20,30,60,0.25)",
            }}
          >
            <span style={{ lineHeight: `${CAP}px`, height: CAP, display: "block" }}>Caption</span>
          </div>
          {/* the tiny word that grows */}
          <div
            style={{
              position: "absolute",
              left: 632,
              top: baseline - cardTop - small,
              height: small,
              fontFamily: c.fontUi,
              fontWeight: 800,
              fontSize: small,
              lineHeight: `${small}px`,
              color: tone,
              whiteSpace: "nowrap",
            }}
          >
            tiny
          </div>
          {/* the verdict */}
          <div
            style={{
              position: "absolute",
              left: 642,
              top: baseline - cardTop + 40,
              width: 84,
              height: 84,
              borderRadius: 42,
              background: GREEN,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              scale: `${ok}`,
              boxShadow: `0 0 30px ${GREEN}88`,
            }}
          >
            <CheckIcon size={54} />
          </div>
        </div>
        <Dock light done={[1, tick, 0]} active={1} />
      </Camera>
    </AbsoluteFill>
  );
}
