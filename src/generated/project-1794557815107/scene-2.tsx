import { z } from "zod";
import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { asset, field, useBrand, wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import {
  Backdrop,
  BriefcaseIcon,
  CLAUDE_LOGO,
  Camera,
  Dock,
  Motif,
  OUT,
  PlugIcon,
  SCENE_COLORS,
  ZONE,
  cardMotion,
  clampAll,
  glass,
} from "./shared";

export const description =
  "A glass title card types out 'Forward-Deployed Engineer', lifts away, and a shiny AI tool box drops into an office building – its plug lying on the floor, not connected";

export const schema = z.object({
  title: z.string().default("Forward-Deployed|Engineer"),
  label: z.string().default("THE JOB"),
  typeOn: z.string().default("forward-deployed"),
  officeOn: z.string().default("Companies"),
  dropOn: z.string().default("buy"),
  unpluggedOn: z.string().default("work"),
});
type Params = z.infer<typeof schema>;

export default function Scene2({ words, durationInFrames, params }: CodeSceneProps<Params>) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = useBrand();
  const color = SCENE_COLORS.blue;
  const red = SCENE_COLORS.magenta;
  const typeAt = wordFrame(words, params.typeOn, 15) - 2;
  const engAt = wordFrame(words, "engineer", 41);
  const officeAt = wordFrame(words, params.officeOn, 68);
  const dropAt = wordFrame(words, params.dropOn, 80);
  const offAt = wordFrame(words, params.unpluggedOn, 145);

  // typing
  const full = params.title.replace("|", "");
  const typeEnd = Math.max(typeAt + 12, engAt + 12);
  const n = Math.round(interpolate(frame, [typeAt, typeEnd], [0, full.length], clampAll));
  const lines = params.title.split("|");
  let left = n;
  const shown = lines.map((l) => {
    const s = l.slice(0, Math.max(0, left));
    left -= l.length;
    return s;
  });
  const cursorOn = Math.floor(frame / 8) % 2 === 0 || (frame >= typeAt && frame < typeEnd);
  const cursorLine = Math.min(lines.length - 1, shown.findIndex((s, i) => s.length < lines[i].length) === -1 ? lines.length - 1 : shown.findIndex((s, i) => s.length < lines[i].length));

  // title card lifts to the top once the office comes
  const lift = interpolate(frame, [officeAt - 4, officeAt + 12], [0, 1], { ...clampAll, easing: OUT });

  // box drop
  const drop = spring({ frame: frame - dropAt, fps, config: { damping: 10, stiffness: 160 } });
  const boxY = interpolate(drop, [0, 1], [-700, 0]);
  const squash = interpolate(frame, [dropAt + 5, dropAt + 8, dropAt + 14], [0, 1, 0], clampAll);
  const off = interpolate(frame, [offAt - 2, offAt + 4], [0, 1], clampAll);
  const offPulse = 0.5 + Math.sin((frame - offAt) / 4) * 0.5;

  const bW = 600;
  const bLeft = ZONE.center - bW / 2;
  const bTop = 556;
  const bH = 374;

  return (
    <AbsoluteFill>
      <Backdrop color={color} y={600} fromX={515} fromY={620} />
      <Motif text="FDE" size={620} top={520} opacity={0.06} />
      <Camera duration={durationInFrames} punchAt={[dropAt + 6]}>
        {/* the office building */}
        {frame >= officeAt - 4 ? (
          <div style={{ position: "absolute", left: bLeft, top: bTop, width: bW, ...cardMotion(frame, officeAt - 4, 7, 0.6) }}>
            <div style={{ ...glass(bW, false, color), height: bH, boxSizing: "border-box", padding: "50px 60px 0", position: "relative" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 22 }}>
                {Array.from({ length: 10 }).map((_, i) => {
                  const litW = (i * 7) % 5 === 1 || i % 4 === 0;
                  return (
                    <div
                      key={i}
                      style={{
                        height: 52,
                        borderRadius: 10,
                        background: litW ? "rgba(255,214,140,0.35)" : "rgba(255,255,255,0.1)",
                        border: "1.5px solid rgba(255,255,255,0.12)",
                      }}
                    />
                  );
                })}
              </div>
              {/* door */}
              <div
                style={{
                  position: "absolute",
                  left: 64,
                  bottom: 0,
                  width: 92,
                  height: 140,
                  borderRadius: "16px 16px 0 0",
                  background: "rgba(255,255,255,0.12)",
                  border: "1.5px solid rgba(255,255,255,0.18)",
                  borderBottom: "none",
                }}
              />
              {/* wall socket */}
              <div
                style={{
                  position: "absolute",
                  right: 50,
                  bottom: 70,
                  width: 74,
                  height: 74,
                  borderRadius: 18,
                  background: "rgba(255,255,255,0.14)",
                  border: `3px solid ${off > 0.5 ? red : "rgba(255,255,255,0.3)"}`,
                  boxShadow: off > 0 ? `0 0 ${40 * off * (0.6 + offPulse * 0.4)}px ${red}` : "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 12,
                }}
              >
                <div style={{ width: 8, height: 22, borderRadius: 4, background: "rgba(0,0,0,0.5)" }} />
                <div style={{ width: 8, height: 22, borderRadius: 4, background: "rgba(0,0,0,0.5)" }} />
              </div>
            </div>
          </div>
        ) : null}

        {/* the AI tool box, its cable and the loose plug */}
        {frame >= dropAt ? (
          <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${boxY}px)` }}>
            <svg width={1080} height={1100} style={{ position: "absolute", left: 0, top: 0 }}>
              <path
                d={`M 630 905 C 655 965, 718 960, 721 ${918 + Math.sin(frame / 9) * 2}`}
                fill="none"
                stroke="rgba(255,255,255,0.75)"
                strokeWidth={9}
                strokeLinecap="round"
              />
            </svg>
            <div style={{ position: "absolute", left: 690, top: 872 + Math.sin(frame / 9) * 2 }}>
              <PlugIcon size={62} color="#ffffff" />
            </div>
            <div
              style={{
                position: "absolute",
                left: ZONE.center - 120,
                top: 690,
                width: 240,
                height: 240,
                borderRadius: 54,
                background: "linear-gradient(150deg, #ffffff 0%, #eef1f6 55%, #d9dee8 100%)",
                boxShadow: `0 24px 50px rgba(0,0,0,0.55), 0 0 80px ${color}66`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transformOrigin: "50% 100%",
                transform: `scale(${1 + squash * 0.08}, ${1 - squash * 0.1}) rotate(${Math.sin(frame / 16) * 1.2}deg)`,
                overflow: "hidden",
              }}
            >
              <Img src={asset(CLAUDE_LOGO)} style={{ width: 140, height: 140, filter: `grayscale(${off * 0.8}) opacity(${1 - off * 0.35})` }} />
              {/* shine */}
              <div
                style={{
                  position: "absolute",
                  left: interpolate((frame - dropAt) % 70, [0, 30], [-200, 300], clampAll),
                  top: -40,
                  width: 60,
                  height: 340,
                  background: "rgba(255,255,255,0.7)",
                  transform: "rotate(25deg)",
                  filter: "blur(6px)",
                }}
              />
              {/* status light */}
              <div
                style={{
                  position: "absolute",
                  right: 22,
                  top: 22,
                  width: 26,
                  height: 26,
                  borderRadius: 13,
                  background: off > 0.5 ? red : "#c7ccd6",
                  boxShadow: off > 0.5 ? `0 0 ${18 + offPulse * 16}px ${red}` : "none",
                }}
              />
            </div>
          </div>
        ) : null}

        {/* the job title card */}
        <div
          style={{
            position: "absolute",
            left: ZONE.left,
            top: interpolate(lift, [0, 1], [400, 268]),
            width: ZONE.width,
            transformOrigin: "50% 0%",
            scale: String(interpolate(lift, [0, 1], [1, 0.64])),
          }}
        >
          <div style={cardMotion(frame, -30, 3)}>
            <div style={{ ...glass(ZONE.width, false, color), padding: "40px 56px 46px", boxSizing: "border-box" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <BriefcaseIcon size={46} color={color} />
                <span style={{ fontFamily: c.fontUi, fontWeight: 800, fontSize: 34, letterSpacing: 3, color: "rgba(255,255,255,0.6)" }}>
                  {params.label}
                </span>
              </div>
              <div style={{ marginTop: 18, minHeight: 2 * 100 }}>
                {lines.map((_, i) => (
                  <div
                    key={i}
                    style={{ fontFamily: c.fontUi, fontWeight: 800, fontSize: 70, lineHeight: 1.14, letterSpacing: -2, color: "#fff", whiteSpace: "nowrap" }}
                  >
                    {shown[i]}
                    {i === cursorLine && cursorOn ? (
                      <span style={{ display: "inline-block", width: 8, height: 68, marginLeft: 6, background: color, verticalAlign: "-8px" }} />
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Dock active="job" activeAt={typeAt + 2} color={color} />
      </Camera>
    </AbsoluteFill>
  );
}
