import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { MONO, useBrand, wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import { Badge, bounceIn, cardStyle, Check, clamp, EASE_OUT, Padlock, pulse, rectStyle, Stage, ZONE } from "./shared";

export const description =
  "npm test sits dimmed with a check while \"rm -rf\" and \"git push\" slide in below and each stops on an orange padlock";

const ROW_H = 190;

export default function Scene7({ words, durationInFrames }: CodeSceneProps) {
  const frame = useCurrentFrame();
  const c = useBrand();

  const rmAt = wordFrame(words, "rm", 28) - 3;
  const pushAt = wordFrame(words, "git", 47) - 3;
  const stillAt = wordFrame(words, "still", 75) - 2;

  const rows = [
    { cmd: "npm test", at: 0, risky: false, y: 300 },
    { cmd: "rm -rf", at: rmAt, risky: true, y: 540 },
    { cmd: "git push", at: pushAt, risky: true, y: 780 },
  ];
  const safeDim = interpolate(frame, [rmAt, rmAt + 8], [1, 0.4], clamp);
  const beat = frame >= stillAt ? pulse(frame - stillAt + 9, 18) : 0;

  return (
    <AbsoluteFill>
      <Stage frame={frame} duration={durationInFrames}>
        {rows.map((r, i) => {
          if (frame < r.at) return null;
          const slide = i === 0 ? 1 : interpolate(frame, [r.at, r.at + 11], [0, 1], { ...clamp, easing: EASE_OUT });
          const lock = r.risky ? bounceIn(frame, r.at + 8, 10) : 1;
          const focus = r.risky ? (i === 2 || frame < pushAt || frame >= stillAt ? 1 : 0.45) : 0;
          return (
            <div
              key={i}
              style={{
                ...rectStyle({ x: ZONE.x, y: r.y, w: ZONE.w, h: ROW_H }),
                ...cardStyle(ZONE.w),
                border: r.risky ? `3px solid rgba(255,112,36,${0.25 + 0.5 * focus})` : "1px solid rgba(255,255,255,0.12)",
                translate: `${(1 - slide) * 900}px 0px`,
                opacity: r.risky ? 0.45 + focus * 0.55 : safeDim,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 40px",
              }}
            >
              <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 72, color: c.text, whiteSpace: "nowrap" }}>
                <span style={{ color: c.textSoft }}>› </span>
                {r.cmd}
              </div>
              {r.risky ? (
                <Badge
                  size={120}
                  bg={c.accent}
                  style={{
                    scale: `${lock * (1 + beat * 0.08)}`,
                    boxShadow: `0 0 ${30 + beat * 30}px rgba(255,112,36,0.5)`,
                  }}
                >
                  <Padlock size={66} color={c.bg} />
                </Badge>
              ) : (
                <Badge size={120} bg="rgba(255,255,255,0.85)">
                  <Check size={64} color={c.bg} />
                </Badge>
              )}
            </div>
          );
        })}
      </Stage>
    </AbsoluteFill>
  );
}
