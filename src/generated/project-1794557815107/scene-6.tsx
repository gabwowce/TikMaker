import { z } from "zod";
import { AbsoluteFill, Img, interpolate, useCurrentFrame } from "remotion";
import { asset, field, useBrand, wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import { Notebook } from "./notebook";
import {
  Backdrop,
  BriefcaseIcon,
  CLAUDE_LOGO,
  CLAUDE_PAGE,
  CalendarIcon,
  Camera,
  CheckIcon,
  Dock,
  LIGHT_TEXT,
  Motif,
  OUT,
  SCENE_COLORS,
  Stopwatch,
  ZONE,
  clampAll,
  usePop,
} from "./shared";

export const description =
  "The paper notebook flips into a real AI tool's page that fills the orders by itself, the stopwatch runs again and stops after a sliver, then everything shrinks into one badge: 'Forward-deployed engineer'";

export const schema = z.object({
  url: z.string().default("claude.ai"),
  badge: z.string().default("Forward-deployed|engineer"),
  flipOn: z.string().default("Automate"),
  timeOn: z.string().default("time"),
  stopOn: z.string().default("again."),
  badgeOn: z.string().default("That's"),
});
type Params = z.infer<typeof schema>;

const ROWS = 3;

export default function Scene6({ words, durationInFrames, params }: CodeSceneProps<Params>) {
  const frame = useCurrentFrame();
  const c = useBrand();
  const teal = SCENE_COLORS.teal;
  const amber = SCENE_COLORS.amber;
  const orange = SCENE_COLORS.orange;
  const flipAt = wordFrame(words, params.flipOn, 0) + 2;
  const timeAt = wordFrame(words, params.timeOn, 52) - 2;
  const stopAt = Math.max(timeAt + 8, wordFrame(words, params.stopOn, 60) + 4);
  const badgeAt = wordFrame(words, params.badgeOn, 76) - 2;
  const miniAt = wordFrame(words, "miniature", 96);

  // notebook → browser card flip
  const a1 = interpolate(frame, [flipAt, flipAt + 7], [0, 90], { ...clampAll, easing: (t) => t * t });
  const a2 = interpolate(frame, [flipAt + 7, flipAt + 16], [-90, 0], { ...clampAll, easing: OUT });
  const showBrowser = frame >= flipAt + 7;
  const float = Math.sin(frame / 14) * 7;

  // stopwatch: moves to the card's corner during the flip, runs, stops early
  const mv = interpolate(frame, [flipAt, flipAt + 16], [0, 1], { ...clampAll, easing: OUT });
  const sweep = interpolate(frame, [timeAt, stopAt], [0, 0.16], clampAll);
  const stopped = frame >= stopAt;
  const stopPulse = interpolate(frame, [stopAt, stopAt + 4, stopAt + 14], [0, 0.14, 0], clampAll);

  // everything shrinks into the badge
  const shrink = interpolate(frame, [badgeAt, badgeAt + 10], [0, 1], { ...clampAll, easing: (t) => t * t });
  const badge = usePop(badgeAt + 6);
  const lines = params.badge.split("|");

  const cardW = ZONE.width;
  const cardTop = 362;
  const shotH = 250;

  return (
    <AbsoluteFill>
      <Backdrop light color={teal} y={640} fromX={515} fromY={640} />
      <Motif text="AI" size={900} top={300} rotate={-8} opacity={0.05} light />
      <Camera duration={durationInFrames} punchAt={[stopAt, miniAt]}>
        {/* scene 5's pill, still there at the cut, gone as the notebook flips */}
        <div
          style={{
            position: "absolute",
            left: ZONE.left,
            width: ZONE.width,
            top: 262,
            display: "flex",
            justifyContent: "center",
            opacity: interpolate(frame, [flipAt, flipAt + 8], [1, 0], clampAll),
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              height: 92,
              padding: "0 34px 0 22px",
              borderRadius: 46,
              background: amber,
              boxShadow: `0 12px 30px ${amber}55, 0 0 70px ${amber}55`,
              whiteSpace: "nowrap",
              fontFamily: c.fontUi,
              fontWeight: 800,
              fontSize: 46,
              color: "#1b1d22",
            }}
          >
            <CalendarIcon size={50} color="#1b1d22" stroke={4} />
            <span>This week · 1 boring task</span>
          </div>
        </div>
        <AbsoluteFill
          style={{
            transform: `scale(${1 - shrink * 0.8})`,
            transformOrigin: "515px 650px",
            opacity: 1 - shrink,
          }}
        >
          <div style={{ position: "absolute", left: 0, top: float, width: 1080, height: 1920, perspective: 1300 }}>
            {!showBrowser ? (
              <Notebook
                left={170}
                top={412}
                width={690}
                height={500}
                heading="Orders"
                rows={5}
                rowProgress={() => 1}
                style={{ transform: `rotateY(${a1}deg)` }}
              />
            ) : (
              <div
                style={{
                  position: "absolute",
                  left: ZONE.left,
                  top: cardTop,
                  width: cardW,
                  borderRadius: 40,
                  overflow: "hidden",
                  background: "#141413",
                  boxShadow: `0 4px 12px rgba(20,30,60,0.1), 0 24px 60px rgba(20,30,60,0.22), 0 0 90px ${teal}44`,
                  transform: `rotateY(${a2}deg)`,
                }}
              >
                {/* browser bar */}
                <div style={{ height: 76, display: "flex", alignItems: "center", gap: 12, padding: "0 26px", background: "#1f1f1d" }}>
                  {["#ff5f57", "#febc2e", "#28c840"].map((col) => (
                    <div key={col} style={{ width: 16, height: 16, borderRadius: 8, background: col }} />
                  ))}
                  <div
                    style={{
                      marginLeft: 14,
                      height: 46,
                      padding: "0 22px 0 12px",
                      borderRadius: 23,
                      background: "rgba(255,255,255,0.08)",
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                    }}
                  >
                    <Img src={asset(CLAUDE_LOGO)} style={{ width: 28, height: 28 }} />
                    <span style={{ fontFamily: c.fontUi, fontWeight: 600, fontSize: 28, color: "rgba(255,255,255,0.8)" }}>{params.url}</span>
                  </div>
                </div>
                {/* the real page, cropped to its hero */}
                <div style={{ width: cardW, height: shotH, overflow: "hidden", position: "relative" }}>
                  <Img
                    src={asset(CLAUDE_PAGE)}
                    style={{
                      position: "absolute",
                      width: 2560 * (cardW / 1280),
                      left: -640 * (cardW / 1280),
                      top: -610 * (cardW / 1280),
                      maxWidth: "none",
                    }}
                  />
                </div>
                {/* orders filling in by themselves */}
                <div style={{ padding: "8px 40px 36px", display: "flex", flexDirection: "column", gap: 18 }}>
                  {Array.from({ length: ROWS }).map((_, i) => {
                    const s = flipAt + 18 + i * 5;
                    const fill = interpolate(frame, [s, s + 8], [0, 1], { ...clampAll, easing: OUT });
                    const done = fill >= 1;
                    return (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: 18 }}>
                        <div
                          style={{
                            width: 44,
                            height: 44,
                            borderRadius: 22,
                            background: done ? teal : "rgba(255,255,255,0.1)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            boxShadow: done ? `0 0 20px ${teal}` : "none",
                          }}
                        >
                          {done ? <CheckIcon size={32} color="#ffffff" stroke={6} /> : null}
                        </div>
                        <div style={{ flex: 1, height: 22, borderRadius: 11, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
                          <div style={{ width: `${fill * (100 - i * 14)}%`, height: "100%", borderRadius: 11, background: "rgba(255,255,255,0.55)" }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* the stopwatch */}
            <div
              style={{
                position: "absolute",
                left: interpolate(mv, [0, 1], [672, 716]),
                top: interpolate(mv, [0, 1], [436, 292]),
                transform: `scale(${interpolate(mv, [0, 1], [1, 0.9]) + stopPulse})`,
                transformOrigin: "0 0",
              }}
            >
              <Stopwatch size={200} sweep={sweep} ghost={0.9} color={stopped ? teal : amber} light />
              {stopped ? (
                <div
                  style={{
                    position: "absolute",
                    left: -10,
                    top: -10,
                    width: 220,
                    height: 220,
                    borderRadius: 110,
                    border: `5px solid ${teal}`,
                    opacity: interpolate(frame, [stopAt, stopAt + 14], [1, 0], clampAll),
                    transform: `scale(${interpolate(frame, [stopAt, stopAt + 14], [1, 1.4], clampAll)})`,
                  }}
                />
              ) : null}
            </div>
          </div>
        </AbsoluteFill>

        {/* the badge: the job in miniature */}
        {frame >= badgeAt + 6 ? (
          <div
            style={{
              position: "absolute",
              left: ZONE.center - 320,
              top: 430 + Math.sin(frame / 14) * 6,
              width: 640,
              padding: "48px 0 54px",
              borderRadius: 56,
              background: "#ffffff",
              boxShadow: `0 4px 12px rgba(20,30,60,0.08), 0 24px 60px rgba(20,30,60,0.16), 0 0 110px ${orange}44`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              opacity: badge.opacity,
              transform: `scale(${badge.scale})`,
            }}
          >
            <div
              style={{
                width: 150,
                height: 150,
                borderRadius: 44,
                background: orange,
                boxShadow: `0 14px 36px ${orange}66`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <BriefcaseIcon size={92} color="#ffffff" stroke={4} />
            </div>
            <div style={{ marginTop: 30, textAlign: "center" }}>
              {lines.map((l, i) => (
                <div key={i} style={{ fontFamily: c.fontUi, fontWeight: 800, fontSize: 68, lineHeight: 1.12, letterSpacing: -2, color: LIGHT_TEXT }}>
                  {l}
                </div>
              ))}
            </div>
          </div>
        ) : null}

        <Dock active="start" activeAt={-20} color={orange} light />
      </Camera>
    </AbsoluteFill>
  );
}
