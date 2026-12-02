import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import {
  Background,
  Camera,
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
  Shot,
  SideFrame,
} from "./shared";

export const description =
  "A phone plays the finished video; a tap freezes it on one frame with a big pause sign, then three empty check slots pop into the dock below";

export default function Scene5({ words, durationInFrames }: CodeSceneProps) {
  const frame = useCurrentFrame();
  const pauseAt = wordFrame(words, "pause", 34) - 3;
  const slotsAt = wordFrame(words, "three", 118) - 4;

  const { screenH, y } = PHONE_C;
  const { w } = phoneSize(screenH);
  const sw = (screenH * 9) / 16;
  const x = CX - w / 2;

  const playing = frame < pauseAt;
  // while playing, the video moves on: a new frame every 12 frames
  const k = Math.floor(Math.min(frame, pauseAt) / 12);
  const shot = FRAMES[(2 + k) % 6]; // lands on the "Plan mode" frame scene 6 inspects
  const progress = interpolate(Math.min(frame, pauseAt), [0, 90], [0.18, 0.62], clamp);

  const tap = prog(frame, pauseAt, 14);
  const pauseSign = frame >= pauseAt ? Math.min(pop(frame, pauseAt + 1, 11, 200), 1.1) : 0;
  const dim = prog(frame, pauseAt, 8) * 0.35;

  return (
    <AbsoluteFill>
      <Background color={COL.blue} y={560} fromX={720} fromY={560}>
        <SideFrame src={FRAMES[1]} side="left" y={380} />
        <SideFrame src={FRAMES[5]} side="right" y={300} />
        <Motif size={520} y={600}>
          ❚❚
        </Motif>
      </Background>
      <Camera duration={durationInFrames} punchAt={pauseAt + 1}>
        <Phone
          x={x}
          y={y}
          screenH={screenH}
          glow={COL.blue}
          style={{
            transform: `perspective(1200px) rotateY(${Math.sin(frame / 30) * 4 - 2}deg) rotateX(3deg)`,
            translate: `0px ${Math.sin(frame / 14) * 8}px`,
          }}
          src={
            <>
              <Shot src={shot} />
              <div style={{ position: "absolute", inset: 0, background: "#000", opacity: dim }} />
              {/* the player's progress bar */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  bottom: 0,
                  width: sw,
                  height: 8,
                  background: "rgba(255,255,255,0.25)",
                }}
              >
                <div style={{ width: `${progress * 100}%`, height: "100%", background: "#fff" }} />
              </div>
              {/* the tap */}
              {frame >= pauseAt ? (
                <div
                  style={{
                    position: "absolute",
                    left: sw / 2 - 90,
                    top: screenH / 2 - 90,
                    width: 180,
                    height: 180,
                    borderRadius: 90,
                    border: "5px solid rgba(255,255,255,0.9)",
                    scale: `${interpolate(tap, [0, 1], [0.4, 1.7])}`,
                    opacity: 1 - tap,
                  }}
                />
              ) : null}
              {/* the pause sign */}
              <div
                style={{
                  position: "absolute",
                  left: sw / 2 - 80,
                  top: screenH / 2 - 80,
                  width: 160,
                  height: 160,
                  borderRadius: 80,
                  background: "rgba(0,0,0,0.45)",
                  backdropFilter: "blur(8px)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 22,
                  scale: `${pauseSign}`,
                  opacity: playing ? 0 : 1,
                }}
              >
                <div style={{ width: 26, height: 76, borderRadius: 8, background: "#fff" }} />
                <div style={{ width: 26, height: 76, borderRadius: 8, background: "#fff" }} />
              </div>
            </>
          }
        />

        <Dock done={[0, 0, 0]} show={[0, 1, 2].map((i) => Math.min(pop(frame, slotsAt + i * 3, 13, 170), 1.06))} />
      </Camera>
    </AbsoluteFill>
  );
}
