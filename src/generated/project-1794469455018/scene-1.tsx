import { z } from "zod";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { field, useBrand, wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import {
  Backdrop,
  Camera,
  INDEED_LOGO,
  Motif,
  SCENE_COLORS,
  SourcePill,
  TrendIcon,
  ZONE,
  cardMotion,
  clampAll,
  countUp,
  fmt,
  glass,
} from "./shared";

export const description =
  "A glass card's counter races from 643 to 5,330 Indeed postings and a big orange +729% badge drops in under it";

export const schema = z.object({
  from: z.number().default(643),
  to: z.number().default(5330),
  badge: z.string().default("+729%"),
  period: z.string().default("Apr 2025 → Apr 2026"),
  source: z.string().default("Indeed postings · Business Insider"),
  countOn: z.string().default("AI"),
  badgeOn: z.string().default("729%"),
});
type Params = z.infer<typeof schema>;

export default function Scene1({ words, durationInFrames, params }: CodeSceneProps<Params>) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = useBrand();
  const color = SCENE_COLORS.orange;
  const countAt = wordFrame(words, params.countOn, 8);
  const badgeAt = wordFrame(words, params.badgeOn, 31);
  const yearAt = wordFrame(words, "year", 82);
  const everAt = wordFrame(words, "ever", 96);
  const dur = Math.max(12, badgeAt - countAt);
  const value = countUp(frame, params.from, params.to, countAt, dur);
  const landed = frame >= countAt + dur;
  const pulse = interpolate(frame, [countAt + dur, countAt + dur + 4, countAt + dur + 12], [0, 0.12, 0], clampAll);
  const drop = spring({ frame: frame - badgeAt, fps, config: { damping: 11, stiffness: 170 } });
  const yearLit = interpolate(frame, [yearAt - 2, yearAt + 4], [0, 1], clampAll);
  const w = ZONE.width;

  return (
    <AbsoluteFill>
      <Backdrop color={color} y={620} />
      <Motif text={params.badge} size={460} top={520} opacity={0.08} />
      <Camera duration={durationInFrames} punchAt={[badgeAt, everAt]}>
        <SourcePill at={-20} logo={INDEED_LOGO} text={params.source} top={280} />
        <div style={{ position: "absolute", left: ZONE.left, top: 410, width: w, ...cardMotion(frame, -30) }}>
          <div
            style={{
              ...glass(w, false, color),
              height: 540,
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              paddingTop: 50,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <div style={{ transform: `scale(${1 + pulse})` }}>
                <TrendIcon size={64} color={landed ? color : "rgba(255,255,255,0.7)"} />
              </div>
              <span
                style={{
                  fontFamily: c.fontUi,
                  fontWeight: 700,
                  fontSize: 40,
                  color: yearLit > 0.5 ? "#fff" : "rgba(255,255,255,0.6)",
                  padding: "6px 18px",
                  borderRadius: 16,
                  background: `rgba(255,112,36,${0.25 * yearLit})`,
                }}
              >
                {params.period}
              </span>
            </div>
            <div
              style={{
                fontFamily: c.fontUi,
                fontWeight: 900,
                fontSize: 210,
                lineHeight: 1.05,
                letterSpacing: -8,
                color: "#fff",
                fontVariantNumeric: "tabular-nums",
                marginTop: 14,
                transform: `scale(${1 + pulse * 0.4})`,
              }}
            >
              {fmt(value)}
            </div>
            {frame >= badgeAt ? (
              <div
                style={{
                  marginTop: 18,
                  padding: "8px 46px",
                  borderRadius: 60,
                  background: color,
                  boxShadow: `0 16px 40px ${color}66, 0 0 90px ${color}88`,
                  fontFamily: c.fontUi,
                  fontWeight: 900,
                  fontSize: 104,
                  lineHeight: 1.1,
                  letterSpacing: -3,
                  color: "#fff",
                  opacity: interpolate(frame - badgeAt, [0, 3], [0, 1], clampAll),
                  transform: `translateY(${(1 - drop) * -160}px) scale(${interpolate(drop, [0, 1], [1.4, 1])}) rotate(${(1 - drop) * -8 - 2}deg)`,
                }}
              >
                {params.badge}
              </div>
            ) : null}
          </div>
        </div>
      </Camera>
    </AbsoluteFill>
  );
}
