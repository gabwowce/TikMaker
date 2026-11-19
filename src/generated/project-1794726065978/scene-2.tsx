import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { MONO, useBrand, wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import { Bar, clamp, EASE_IN, EASE_OUT, PromptCard, Stage, Terminal, ZONE } from "./shared";

export const description =
  "A Claude Code terminal wipes clean into a fresh session, then two prompts pop out under it: \"npm test?\" and \"edit?\"";

const HISTORY = [0.7, 0.45, 0.82, 0.55, 0.66];

export default function Scene2({ words, durationInFrames }: CodeSceneProps) {
  const frame = useCurrentFrame();
  const c = useBrand();

  const wipe = interpolate(frame, [wordFrame(words, "new", 9) - 2, wordFrame(words, "session", 19) + 4], [0, 1], {
    ...clamp,
    easing: EASE_IN,
  });
  const firstAt = wordFrame(words, "can", 28) - 3;
  const secondAt = wordFrame(words, "can", 75, 5) - 3;

  const term = { x: ZONE.x, y: 270, w: ZONE.w, h: 360 };
  const p1 = { x: ZONE.x, y: 670, w: ZONE.w };
  const p2 = { x: ZONE.x, y: 890, w: ZONE.w };
  const in1 = interpolate(frame, [firstAt, firstAt + 12], [0, 1], { ...clamp, easing: EASE_OUT });
  const in2 = interpolate(frame, [secondAt, secondAt + 12], [0, 1], { ...clamp, easing: EASE_OUT });
  const blink = Math.floor(frame / 14) % 2 === 0;

  return (
    <AbsoluteFill>
      <Stage frame={frame} duration={durationInFrames}>
        <Terminal rect={term}>
          {/* yesterday's history – wiped away for the new session */}
          <div
            style={{
              position: "absolute",
              left: 40,
              right: 40,
              top: 34,
              display: "flex",
              flexDirection: "column",
              gap: 26,
              opacity: 1 - wipe,
              translate: `0px ${-wipe * 60}px`,
            }}
          >
            {HISTORY.map((f, i) => (
              <Bar key={i} w={690 * f} h={24} />
            ))}
          </div>
          {/* the fresh prompt line */}
          <div
            style={{
              position: "absolute",
              left: 40,
              bottom: 40,
              display: "flex",
              alignItems: "center",
              gap: 22,
              fontFamily: MONO,
              fontWeight: 700,
              fontSize: 64,
              color: c.textSoft,
              opacity: interpolate(wipe, [0.6, 1], [0, 1], clamp),
            }}
          >
            ›
            <div style={{ width: 34, height: 60, borderRadius: 4, background: c.accent, opacity: blink ? 1 : 0.2 }} />
          </div>
        </Terminal>

        {frame >= firstAt ? (
          <PromptCard
            rect={{ ...p1, y: p1.y - (1 - in1) * 70 }}
            cmd="npm test"
            focus={frame < secondAt ? 1 : 0}
            style={{
              opacity: in1 * interpolate(frame, [secondAt, secondAt + 8], [1, 0.4], clamp),
              scale: `${interpolate(in1, [0, 0.7, 1], [0.9, 1.02, 1])}`,
            }}
          />
        ) : null}
        {frame >= secondAt ? (
          <PromptCard
            rect={{ ...p2, y: p2.y - (1 - in2) * 70 }}
            cmd="edit"
            kind="file"
            focus={1}
            style={{ opacity: in2, scale: `${interpolate(in2, [0, 0.7, 1], [0.9, 1.02, 1])}` }}
          />
        ) : null}
      </Stage>
    </AbsoluteFill>
  );
}
