import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { MONO, useBrand, wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import { Badge, Bar, bounceIn, cardStyle, Check, clamp, EASE_OUT, FileIcon, rectStyle, Stage, Terminal, ZONE } from "./shared";

export const description =
  "settings.json gets three new allow rows, then the terminal below reruns the task: a bar fills straight through and a big orange check lands";

const ROWS = [0.6, 0.74, 0.5];

export default function Scene9({ words, durationInFrames }: CodeSceneProps) {
  const frame = useCurrentFrame();
  const c = useBrand();

  const addAt = wordFrame(words, "add", 19) - 2;
  const rowAt = [addAt, addAt + 7, addAt + 14];
  const rerunAt = wordFrame(words, "rerun", 75) - 3;
  const fill = interpolate(frame, [rerunAt, rerunAt + 14], [0, 1], { ...clamp, easing: EASE_OUT });
  const doneAt = rerunAt + 14;
  const done = bounceIn(frame, doneAt, 10);
  const termOn = interpolate(frame, [rerunAt - 6, rerunAt], [0.4, 1], clamp);
  const fileDim = interpolate(frame, [rerunAt - 6, rerunAt], [1, 0.45], clamp);

  const file = { x: ZONE.x, y: 270, w: ZONE.w, h: 400 };
  const term = { x: ZONE.x, y: 720, w: ZONE.w, h: 330 };

  return (
    <AbsoluteFill>
      <Stage frame={frame} duration={durationInFrames}>
        {/* settings.json with its allow rows */}
        <div style={{ ...rectStyle(file), ...cardStyle(file.w), opacity: fileDim }}>
          <div
            style={{
              height: 110,
              display: "flex",
              alignItems: "center",
              gap: 22,
              padding: "0 36px",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
              background: "rgba(255,255,255,0.03)",
            }}
          >
            <FileIcon size={60} color={c.textSoft} />
            <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 52, color: c.text }}>settings.json</div>
          </div>
          <div style={{ position: "absolute", left: 40, right: 40, top: 140, display: "flex", flexDirection: "column", gap: 22 }}>
            {ROWS.map((f, i) => {
              const inn = interpolate(frame, [rowAt[i], rowAt[i] + 9], [0, 1], { ...clamp, easing: EASE_OUT });
              const active = frame >= rowAt[i] && (i === 2 || frame < rowAt[i + 1]) && frame < rerunAt;
              return (
                <div
                  key={i}
                  style={{
                    height: 60,
                    display: "flex",
                    alignItems: "center",
                    gap: 24,
                    opacity: inn,
                    translate: `${(1 - inn) * 40}px 0px`,
                  }}
                >
                  <Badge size={56} bg={active ? c.accent : "rgba(255,255,255,0.85)"}>
                    <span style={{ fontFamily: c.fontStrong, fontSize: 44, color: c.bg, lineHeight: "44px", paddingTop: 4 }}>+</span>
                  </Badge>
                  <Bar w={560 * f} h={26} color={active ? "rgba(255,112,36,0.55)" : undefined} />
                </div>
              );
            })}
          </div>
        </div>

        {/* the rerun */}
        <Terminal rect={term} style={{ opacity: termOn }}>
          <div
            style={{
              position: "absolute",
              left: 40,
              right: 40,
              top: 0,
              bottom: 0,
              display: "flex",
              alignItems: "center",
              gap: 34,
            }}
          >
            <div
              style={{
                flex: 1,
                height: 52,
                borderRadius: 26,
                background: "rgba(255,255,255,0.07)",
                overflow: "hidden",
              }}
            >
              <div style={{ width: `${fill * 100}%`, height: "100%", borderRadius: 26, background: done > 0.1 ? c.accent : "#8a8d94" }} />
            </div>
            <Badge
              size={150}
              bg={done > 0.05 ? c.accent : "rgba(255,255,255,0.06)"}
              style={{
                scale: `${0.6 + done * 0.4}`,
                boxShadow: done > 0.05 ? `0 0 50px rgba(255,112,36,0.55)` : undefined,
              }}
            >
              <Check size={90} color={done > 0.05 ? c.bg : "rgba(255,255,255,0.2)"} />
            </Badge>
          </div>
        </Terminal>
      </Stage>
    </AbsoluteFill>
  );
}
