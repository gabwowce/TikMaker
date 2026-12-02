import { AbsoluteFill, Img, interpolate, useCurrentFrame } from "remotion";
import { wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import {
  Background,
  Camera,
  CLAUDE_LOGO,
  clamp,
  COL,
  CX,
  EASE,
  FRAMES,
  phoneSize,
  Phone,
  pop,
  prog,
  Shot,
  SideFrame,
} from "./shared";

export const description =
  "The finished video's frames drop one by one into a phone and a purple scan line sweeps down each one, while a row of six dots fills under it";

export default function Scene2({ words, durationInFrames }: CodeSceneProps) {
  const frame = useCurrentFrame();
  const agentAt = wordFrame(words, "agent", 27) - 2;
  // one frame lands on each beat
  const beats = [
    wordFrame(words, "renders", 46),
    wordFrame(words, "frame", 63),
    wordFrame(words, "every", 79),
    wordFrame(words, "and", 98),
    wordFrame(words, "looks", 108) + 6,
    wordFrame(words, "like", 121) + 8,
  ].map((b) => b - 4);
  const SCAN = 14;

  const screenH = 700;
  const { w, h } = phoneSize(screenH);
  const x = CX - w / 2;
  const y = 282;
  const sw = (screenH * 9) / 16;

  const landed = beats.filter((b) => frame >= b).length; // frames that have arrived
  const cur = landed - 1;
  const curAt = cur >= 0 ? beats[cur] : 0;
  const drop = cur >= 0 ? prog(frame, curAt, 9) : 1;
  const scan = cur >= 0 ? interpolate(frame, [curAt + 8, curAt + 8 + SCAN], [0, 1], { ...clamp, easing: EASE }) : 0;
  const scanning = cur >= 0 && scan > 0 && scan < 1;

  const badge = Math.min(pop(frame, agentAt), 1.08);

  return (
    <AbsoluteFill>
      <Background color={COL.purple} y={600} fromY={620}>
        <SideFrame src={FRAMES[2]} side="left" y={330} />
        <SideFrame src={FRAMES[4]} side="right" y={470} />
      </Background>
      <Camera duration={durationInFrames}>
        <Phone
          x={x}
          y={y}
          screenH={screenH}
          glow={COL.purple}
          style={{
            transform: `perspective(1200px) rotateY(${Math.sin(frame / 30) * 4 - 3}deg) rotateX(3deg)`,
            translate: `0px ${Math.sin(frame / 14) * 8}px`,
          }}
          src={
            <>
              {/* the previous frame stays under the one dropping in */}
              {cur >= 1 ? <Shot src={FRAMES[(cur - 1) % 6]} /> : null}
              {cur >= 0 ? (
                <Shot
                  src={FRAMES[cur % 6]}
                  style={{ translate: `0px ${(drop - 1) * screenH}px`, boxShadow: "0 -20px 40px rgba(0,0,0,0.6)" }}
                />
              ) : (
                <div style={{ position: "absolute", inset: 0, background: "#0b0d14" }} />
              )}
              {/* the scan line */}
              {scanning ? (
                <>
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      width: sw,
                      top: scan * screenH - 160,
                      height: 160,
                      background: `linear-gradient(180deg, ${COL.purple}00, ${COL.purple}55)`,
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      width: sw,
                      top: scan * screenH - 3,
                      height: 6,
                      background: "#e9e2ff",
                      boxShadow: `0 0 24px 6px ${COL.purple}`,
                    }}
                  />
                </>
              ) : null}
            </>
          }
        />

        {/* the agent: Claude's logo on the phone's corner */}
        <div
          style={{
            position: "absolute",
            left: x + w - 74,
            top: y - 28,
            width: 124,
            height: 124,
            borderRadius: 36,
            background: "#1a1420",
            border: "1.5px solid rgba(255,255,255,0.2)",
            boxShadow: `0 16px 40px rgba(0,0,0,0.5), 0 0 ${scanning ? 50 : 20}px ${COL.purple}aa`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            scale: `${badge}`,
            rotate: `${8 + Math.sin(frame / 20) * 3}deg`,
          }}
        >
          <Img src={CLAUDE_LOGO} style={{ width: 76, height: 76 }} />
        </div>

        {/* one dot per scene, filled once it is checked */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: y + h + 26,
            translate: `${CX - 540}px 0px`,
            display: "flex",
            justifyContent: "center",
            gap: 22,
          }}
        >
          {beats.map((b, i) => {
            const done = prog(frame, b + 8 + SCAN, 6);
            return (
              <div
                key={i}
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: 13,
                  border: `3px solid ${done > 0.5 ? COL.purple : "rgba(255,255,255,0.25)"}`,
                  background: done > 0.5 ? "#c4b5fd" : "transparent",
                  boxShadow: done > 0.5 ? `0 0 18px ${COL.purple}` : "none",
                  scale: `${interpolate(done, [0, 0.6, 1], [1, 1.3, 1])}`,
                  boxSizing: "border-box",
                }}
              />
            );
          })}
        </div>
      </Camera>
    </AbsoluteFill>
  );
}
