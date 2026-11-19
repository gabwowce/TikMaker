import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { useBrand, wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import { Badge, Bar, bounceIn, cardStyle, Check, clamp, Padlock, popScale, pulse, rectStyle, Stage, ZONE } from "./shared";

export const description =
  "A split screen: a big check with three safe command cards stacking on the left, a big orange padlock with two dangerous ones on the right";

const COL_W = 365;
const LEFT_X = ZONE.x;
const RIGHT_X = ZONE.x + COL_W + 40;
const CHIP_H = 120;
const chipY = (i: number) => 520 + i * (CHIP_H + 30);
const SAFE = [0.62, 0.78, 0.5];
const RISKY = [0.55, 0.72];

export default function Scene8({ words, durationInFrames }: CodeSceneProps) {
  const frame = useCurrentFrame();
  const c = useBrand();

  const safeAt = [0, wordFrame(words, "boring", 19) - 2, wordFrame(words, "safe", 28) - 2];
  const keepAt = wordFrame(words, "keep", 47) - 2;
  const riskyAt = [keepAt, wordFrame(words, "asking", 56) - 2];
  const dangerAt = wordFrame(words, "dangerous", 84) - 3;

  // focus: the safe side first, the dangerous side from "Keep"
  const rightOn = interpolate(frame, [keepAt, keepAt + 8], [0, 1], clamp);
  const leftDim = 1 - rightOn * 0.5;
  const rightHead = bounceIn(frame, keepAt - 4, 10);
  const beat = frame >= dangerAt ? pulse(frame - dangerAt + 9, 18) : 0;

  return (
    <AbsoluteFill>
      <Stage frame={frame} duration={durationInFrames}>
        {/* divider */}
        <div
          style={{
            position: "absolute",
            left: ZONE.x + COL_W + 19,
            top: 300,
            width: 2,
            height: 640,
            background: "rgba(255,255,255,0.1)",
          }}
        />

        {/* safe column */}
        <div style={{ position: "absolute", left: LEFT_X, top: 300, width: COL_W, display: "flex", justifyContent: "center", opacity: leftDim }}>
          <Badge size={170} bg={rightOn < 0.5 ? c.accent : "rgba(255,255,255,0.85)"}>
            <Check size={100} color={c.bg} />
          </Badge>
        </div>
        {SAFE.map((f, i) =>
          frame >= safeAt[i] ? (
            <div
              key={i}
              style={{
                ...rectStyle({ x: LEFT_X, y: chipY(i), w: COL_W, h: CHIP_H }),
                ...cardStyle(COL_W),
                display: "flex",
                alignItems: "center",
                gap: 22,
                padding: "0 28px",
                opacity: leftDim,
                scale: `${i === 0 ? 1 : popScale(frame, safeAt[i])}`,
              }}
            >
              <Check size={56} color={c.text} />
              <Bar w={220 * f} h={24} />
            </div>
          ) : null,
        )}

        {/* dangerous column */}
        {frame >= keepAt - 4 ? (
          <div style={{ position: "absolute", left: RIGHT_X, top: 300, width: COL_W, display: "flex", justifyContent: "center" }}>
            <Badge
              size={170}
              bg={c.accent}
              style={{ scale: `${rightHead * (1 + beat * 0.07)}`, boxShadow: `0 0 ${30 + beat * 40}px rgba(255,112,36,0.5)` }}
            >
              <Padlock size={96} color={c.bg} />
            </Badge>
          </div>
        ) : null}
        {RISKY.map((f, i) =>
          frame >= riskyAt[i] ? (
            <div
              key={i}
              style={{
                ...rectStyle({ x: RIGHT_X, y: chipY(i), w: COL_W, h: CHIP_H }),
                ...cardStyle(COL_W),
                border: `3px solid rgba(255,112,36,${0.4 + beat * 0.4})`,
                display: "flex",
                alignItems: "center",
                gap: 22,
                padding: "0 28px",
                scale: `${popScale(frame, riskyAt[i])}`,
              }}
            >
              <Padlock size={52} color={c.accent} />
              <Bar w={220 * f} h={24} />
            </div>
          ) : null,
        )}
      </Stage>
    </AbsoluteFill>
  );
}
