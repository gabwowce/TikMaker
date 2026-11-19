import { z } from "zod";
import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { asset, field, useBrand, wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import {
  Backdrop,
  BIWordmark,
  Camera,
  INDEED_LOGO,
  Motif,
  OUT,
  SCENE_COLORS,
  ZONE,
  cardMotion,
  clampAll,
  countUp,
  fmt,
  glass,
} from "./shared";

export const description =
  "A glass card's counter races from 643 to 5,330 Indeed postings for a hidden job, an orange +729% sticker slaps onto its corner and a real Business Insider source tag slides in below";

export const schema = z.object({
  from: z.number().default(643),
  to: z.number().default(5330),
  badge: z.string().default("+729%"),
  period: z.string().default("Apr 2025 → Apr 2026"),
  countOn: z.string().default("AI"),
  badgeOn: z.string().default("729%"),
  sourceOn: z.string().default("year"),
  hiddenOn: z.string().default("nobody"),
});
type Params = z.infer<typeof schema>;

export default function Scene1({ words, durationInFrames, params }: CodeSceneProps<Params>) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = useBrand();
  const color = SCENE_COLORS.orange;
  const countAt = wordFrame(words, params.countOn, 8);
  const badgeAt = wordFrame(words, params.badgeOn, 31);
  const sourceAt = wordFrame(words, params.sourceOn, 78) - 4;
  const hiddenAt = wordFrame(words, params.hiddenOn, 107);
  const dur = Math.max(14, badgeAt - countAt);
  const value = countUp(frame, params.from, params.to, countAt, dur);
  const p = interpolate(frame, [countAt, countAt + dur], [0, 1], { ...clampAll, easing: OUT });
  const landed = frame >= countAt + dur;
  const pulse = interpolate(frame, [countAt + dur, countAt + dur + 4, countAt + dur + 12], [0, 0.12, 0], clampAll);
  const drop = spring({ frame: frame - badgeAt, fps, config: { damping: 11, stiffness: 170 } });
  const src = interpolate(frame, [sourceAt, sourceAt + 14], [0, 1], { ...clampAll, easing: OUT });
  const hide = interpolate(frame, [hiddenAt - 2, hiddenAt + 4, hiddenAt + 16], [0, 1, 0.35], clampAll);
  const w = ZONE.width;

  // the rising line drawn under the number while the counter runs
  const pts = [
    [0, 92],
    [80, 86],
    [160, 88],
    [240, 74],
    [320, 70],
    [400, 52],
    [480, 44],
    [560, 22],
    [650, 6],
  ];
  const path = pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");

  return (
    <AbsoluteFill>
      <Backdrop color={color} y={620} />
      <Motif text={params.badge} size={460} top={520} opacity={0.08} />
      <Camera duration={durationInFrames} punchAt={[badgeAt, hiddenAt]}>
        <div style={{ position: "absolute", left: ZONE.left, top: 360, width: w, ...cardMotion(frame, -30) }}>
          <div
            style={{
              ...glass(w, false, color),
              height: 530,
              boxSizing: "border-box",
              padding: "46px 56px 0",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {/* Indeed postings for [hidden job] */}
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <div style={{ width: 66, height: 66, borderRadius: 18, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Img src={asset(INDEED_LOGO)} style={{ width: 44, height: 44 }} />
              </div>
              <span style={{ fontFamily: c.fontUi, fontWeight: 700, fontSize: 42, color: "rgba(255,255,255,0.7)" }}>jobs for</span>
              <div
                style={{
                  width: 250,
                  height: 58,
                  borderRadius: 16,
                  background: `repeating-linear-gradient(110deg, rgba(255,255,255,0.22) 0 14px, rgba(255,255,255,0.12) 14px 28px)`,
                  border: `2px solid ${hide > 0.4 ? color : "rgba(255,255,255,0.18)"}`,
                  boxShadow: `0 0 ${50 * hide}px ${color}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: `scale(${1 + hide * 0.08})`,
                }}
              >
                <span style={{ fontFamily: c.fontUi, fontWeight: 900, fontSize: 44, color: "#fff", opacity: 0.85 }}>?</span>
              </div>
            </div>
            <div
              style={{
                fontFamily: c.fontUi,
                fontWeight: 900,
                fontSize: 236,
                lineHeight: 1.05,
                letterSpacing: -9,
                color: "#fff",
                fontVariantNumeric: "tabular-nums",
                marginTop: 18,
                transform: `scale(${1 + pulse * 0.4})`,
              }}
            >
              {fmt(value)}
            </div>
            <svg width={650} height={110} viewBox="-10 -10 670 120" style={{ marginTop: 6 }}>
              <path
                d={path}
                fill="none"
                stroke={landed ? color : "rgba(255,255,255,0.6)"}
                strokeWidth={9}
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                strokeDasharray={`${p} 1`}
              />
              {p > 0.98 ? <circle cx={650} cy={6} r={14 + pulse * 30} fill={color} /> : null}
            </svg>
          </div>
        </div>

        {/* the +729% sticker on the card's top-right corner */}
        {frame >= badgeAt ? (
          <div
            style={{
              position: "absolute",
              right: 1080 - 880,
              top: 290,
              padding: "6px 34px",
              borderRadius: 50,
              background: color,
              boxShadow: `0 16px 40px ${color}66, 0 0 90px ${color}88`,
              fontFamily: c.fontUi,
              fontWeight: 900,
              fontSize: 92,
              lineHeight: 1.1,
              letterSpacing: -3,
              color: "#fff",
              opacity: interpolate(frame - badgeAt, [0, 3], [0, 1], clampAll),
              transform: `translateY(${(1 - drop) * -140 + Math.sin(frame / 14) * 5}px) scale(${interpolate(drop, [0, 1], [1.5, 1])}) rotate(${(1 - drop) * -10 + 5}deg)`,
            }}
          >
            {params.badge}
          </div>
        ) : null}

        {/* source tag: Indeed via Business Insider · period */}
        {frame >= sourceAt ? (
          <div
            style={{
              position: "absolute",
              left: ZONE.left,
              width: w,
              top: 932,
              display: "flex",
              justifyContent: "center",
              opacity: interpolate(src, [0, 0.3], [0, 1], clampAll),
              transform: `translateY(${(1 - src) * 90}px)`,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 10,
                padding: "18px 36px 16px",
                borderRadius: 30,
                background: "#ffffff",
                boxShadow: "0 14px 40px rgba(0,0,0,0.45)",
                whiteSpace: "nowrap",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <Img src={asset(INDEED_LOGO)} style={{ width: 44, height: 44 }} />
                <span style={{ fontFamily: c.fontUi, fontWeight: 700, fontSize: 32, color: "#6b7280" }}>Indeed via</span>
                <BIWordmark height={32} />
              </div>
              <span style={{ fontFamily: c.fontUi, fontWeight: 800, fontSize: 32, color: "#1b1d22" }}>{params.period}</span>
            </div>
          </div>
        ) : null}
      </Camera>
    </AbsoluteFill>
  );
}
