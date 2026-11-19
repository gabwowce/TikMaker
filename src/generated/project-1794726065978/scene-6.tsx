import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { useBrand, wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import { Badge, Bar, Check, clamp, EASE_OUT, pulse, Stage, Terminal, ZONE, bounceIn } from "./shared";

export const description =
  "The same task runs again in the terminal: log lines with checks scroll straight through to done, while a big orange \"0 prompts\" counter never moves";

const ROW = 70;
const LOG = [0.62, 0.78, 0.5, 0.7, 0.44, 0.66, 0.8, 0.56, 0.72, 0.48, 0.6, 0.76, 0.52, 0.68, 0.58, 0.74, 0.46, 0.64];

export default function Scene6({ words, durationInFrames }: CodeSceneProps) {
  const frame = useCurrentFrame();
  const c = useBrand();

  const finishAt = wordFrame(words, "finish", 66);
  const notAt = wordFrame(words, "not", 75) - 2;

  const term = { x: ZONE.x, y: 270, w: ZONE.w, h: 500 };
  const bodyH = term.h - 64;
  const visible = Math.floor((bodyH - 30) / ROW);
  // the rows written so far – the log grows and scrolls until "finish"
  const written = interpolate(frame, [0, finishAt], [3, LOG.length], clamp);
  const n = Math.floor(written);
  const offset = Math.max(0, written - visible) * ROW;
  const doneIn = bounceIn(frame, finishAt - 2, 10);
  const ping = interpolate(frame, [notAt, notAt + 6, notAt + 16], [1, 1.12, 1], { ...clamp, easing: EASE_OUT });
  const glow = frame >= notAt ? 0.6 + pulse(frame, 30) * 0.4 : 0.35;

  return (
    <AbsoluteFill>
      <Stage frame={frame} duration={durationInFrames}>
        <Terminal rect={term}>
          <div style={{ position: "absolute", left: 40, right: 40, top: 26 - offset }}>
            {LOG.slice(0, n + 1).map((f, i) => {
              const last = i === LOG.length - 1;
              const appear = interpolate(written - i, [0, 0.6], [0, 1], clamp);
              return (
                <div key={i} style={{ height: ROW, display: "flex", alignItems: "center", gap: 22, opacity: appear }}>
                  {last ? (
                    <Badge size={52} bg={LIGHT_OR(c.text, doneIn)} style={{ scale: `${0.6 + doneIn * 0.4}` }}>
                      <Check size={32} color={c.bg} />
                    </Badge>
                  ) : (
                    <Check size={40} color={c.textSoft} />
                  )}
                  <Bar w={600 * f} h={22} color={last && doneIn > 0.5 ? "#8a8d94" : undefined} />
                </div>
              );
            })}
          </div>
        </Terminal>

        {/* the prompt counter – stays at zero */}
        <div
          style={{
            position: "absolute",
            left: ZONE.x,
            top: 830,
            width: ZONE.w,
            height: 220,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 40,
          }}
        >
          <div
            style={{
              fontFamily: c.fontStrong,
              fontSize: 230 * c.widthFactor,
              lineHeight: "220px",
              color: c.accent,
              scale: `${ping}`,
              textShadow: `0 0 60px rgba(255,112,36,${glow})`,
              paddingTop: 12,
            }}
          >
            0
          </div>
          <div style={{ fontFamily: c.fontStrong, fontSize: 80 * c.widthFactor, color: c.text }}>prompts</div>
        </div>
      </Stage>
    </AbsoluteFill>
  );
}

// the last row's badge turns light as the run finishes
function LIGHT_OR(light: string, t: number) {
  return t > 0.5 ? light : "rgba(255,255,255,0.12)";
}
