import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { useBrand, wordFrame } from "../../video/brand/kit";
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
  prog,
  Shot,
} from "./shared";

export const description =
  "On the phone everything dims except the one Claude Code card, which lights up in an orange glow; the third dock slot ticks green and all three checks glow";

// Where the focal card sits in the real frame (fractions of the screen).
const FOCUS = { x: 0.08, y: 0.255, w: 0.84, h: 0.185 };

export default function Scene8({ words, durationInFrames }: CodeSceneProps) {
  const frame = useCurrentFrame();
  const c = useBrand();
  const dimAt = wordFrame(words, "one", 22) - 3;
  const eyeAt = wordFrame(words, "eye", 39) - 3;
  const firstAt = wordFrame(words, "first", 56) - 2;

  const { screenH, y } = PHONE_C;
  const { w } = phoneSize(screenH);
  const sw = (screenH * 9) / 16;
  const x = CX - w / 2;

  const dim = prog(frame, dimAt, 12);
  const ring = prog(frame, eyeAt, 10);
  const breathe = 0.75 + Math.sin(frame / 7) * 0.25;
  const tick = prog(frame, firstAt, 10);
  const allLit = interpolate(frame, [firstAt + 8, firstAt + 14, firstAt + 30], [0, 1, 0.6], clamp);

  const fx = FOCUS.x * sw;
  const fy = FOCUS.y * screenH;
  const fw = FOCUS.w * sw;
  const fh = FOCUS.h * screenH;

  return (
    <AbsoluteFill>
      <Background color={COL.orange} y={540} fromY={560}>
        <Motif size={900} y={640}>
          1
        </Motif>
      </Background>
      <Camera duration={durationInFrames} punchAt={eyeAt}>
        <Phone
          x={x}
          y={y}
          screenH={screenH}
          glow={c.accent}
          style={{
            transform: `perspective(1200px) rotateY(${Math.sin(frame / 30) * 4 - 2}deg) rotateX(3deg)`,
            translate: `0px ${Math.sin(frame / 14) * 8}px`,
          }}
          src={
            <>
              <Shot src={FRAMES[3]} />
              {/* everything else dims: four dark panes around the card */}
              {[
                { left: 0, top: 0, width: sw, height: fy },
                { left: 0, top: fy + fh, width: sw, height: screenH - fy - fh },
                { left: 0, top: fy, width: fx, height: fh },
                { left: fx + fw, top: fy, width: sw - fx - fw, height: fh },
              ].map((r, i) => (
                <div
                  key={i}
                  style={{ position: "absolute", ...r, background: "#000", opacity: dim * 0.78, filter: "blur(0px)" }}
                />
              ))}
              {/* the one focus */}
              <div
                style={{
                  position: "absolute",
                  left: fx - 6,
                  top: fy - 6,
                  width: fw + 12,
                  height: fh + 12,
                  borderRadius: 26,
                  border: `4px solid ${c.accent}`,
                  boxShadow: `0 0 ${40 * breathe}px ${c.accent}, inset 0 0 20px ${c.accent}66`,
                  opacity: ring,
                  scale: `${interpolate(ring, [0, 1], [1.15, 1])}`,
                }}
              />
            </>
          }
        />
        <Dock done={[1, 1, tick]} active={2} allLit={allLit} />
      </Camera>
    </AbsoluteFill>
  );
}
