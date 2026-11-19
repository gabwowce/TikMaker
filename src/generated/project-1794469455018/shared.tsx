import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DARK_BG, LIGHT_BG, LIGHT_TEXT, LIGHT_TEXT_SOFT, SCENE_COLORS, asset, useBrand } from "../../video/brand/kit";

// ── Real pictures fetched for this video ────────────────────────────────────
export const INDEED_LOGO = "/assets/agent/project-1794469455018/indeed.svg";
export const CLAUDE_LOGO = "/assets/agent/project-1794469455018/claude.svg";
// LinkedIn's "Jobs on the Rise 2026" article (behind a sign-in wall – only
// ever used blurred, as the faint motif behind the ranking card).
export const LI_PAGE = "/assets/agent/project-1794469455018/li-rise.png";

export const clampAll = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const ZONE = { left: 130, width: 770, center: 515, top: 250, bottom: 1080 };
export const RED = SCENE_COLORS.magenta;
export const GREEN = SCENE_COLORS.teal;

export const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

// A counter value: fast, then slowing (ease-out), from `start` over `dur`.
export function countUp(frame: number, from: number, to: number, start: number, dur = 24) {
  return interpolate(frame, [start, start + dur], [from, to], {
    ...clampAll,
    easing: Easing.out(Easing.cubic),
  });
}

// ── Painted background: navy (or off-white) + one breathing colour glow ────
export function Backdrop({
  color,
  light = false,
  x = 515,
  y = 640,
  fromX,
  fromY,
}: {
  color: string;
  light?: boolean;
  x?: number;
  y?: number;
  fromX?: number;
  fromY?: number;
}) {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0, 1], { ...clampAll, easing: OUT });
  const gx = interpolate(enter, [0, 1], [fromX ?? x, x]) + Math.sin(frame / 40) * 60;
  const gy = interpolate(enter, [0, 1], [fromY ?? y, y]) + Math.cos(frame / 52) * 40;
  const breathe = 0.45 + Math.sin(frame / 22) * 0.1;
  return (
    <AbsoluteFill style={{ background: light ? LIGHT_BG : DARK_BG }}>
      <div
        style={{
          position: "absolute",
          left: gx - 700,
          top: gy - 700,
          width: 1400,
          height: 1400,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${color} 0%, ${color}00 65%)`,
          opacity: light ? breathe * 0.55 : breathe,
          filter: "blur(30px)",
        }}
      />
    </AbsoluteFill>
  );
}

// ── The giant faint motif: a huge word / number, never readable ────────────
export function Motif({
  text,
  light = false,
  size = 520,
  top = 360,
  rotate = -8,
  opacity = 0.07,
}: {
  text: string;
  light?: boolean;
  size?: number;
  top?: number;
  rotate?: number;
  opacity?: number;
}) {
  const frame = useCurrentFrame();
  const c = useBrand();
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: -400,
          right: -400,
          top: top + Math.sin(frame / 50) * 18,
          textAlign: "center",
          fontFamily: c.fontUi,
          fontWeight: 900,
          fontSize: size,
          lineHeight: 1,
          letterSpacing: -size * 0.04,
          whiteSpace: "nowrap",
          color: light ? LIGHT_TEXT : "#ffffff",
          opacity,
          filter: "blur(14px)",
          transform: `rotate(${rotate}deg) translateX(${-frame * 0.6}px)`,
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
}

// A real page, huge, blurred and tilted behind everything.
export function PageMotif({ src, opacity = 0.16 }: { src: string; opacity?: number }) {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Img
        src={asset(src)}
        style={{
          position: "absolute",
          left: -260,
          top: 120 + Math.sin(frame / 50) * 20,
          width: 1600,
          opacity,
          filter: "blur(16px)",
          transform: `rotate(-7deg) scale(${1 + frame / 3000})`,
        }}
      />
    </AbsoluteFill>
  );
}

// ── Glass card look ─────────────────────────────────────────────────────────
export function glass(width: number, light = false, glow?: string): CSSProperties {
  return light
    ? {
        background: "#ffffff",
        borderRadius: width * 0.06,
        boxShadow: `0 4px 12px rgba(20,30,60,0.08), 0 20px 50px rgba(20,30,60,0.14)${glow ? `, 0 0 90px ${glow}33` : ""}`,
        border: "1.5px solid rgba(20,30,60,0.06)",
      }
    : {
        background: "rgba(255,255,255,0.08)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        borderRadius: width * 0.06,
        border: "1.5px solid rgba(255,255,255,0.14)",
        borderTop: "1.5px solid rgba(255,255,255,0.3)",
        boxShadow: `0 8px 16px rgba(0,0,0,0.25), 0 32px 80px rgba(0,0,0,0.5)${glow ? `, 0 0 110px ${glow}55` : ""}`,
      };
}

// A card entering from below with its tilt revealing, then floating.
// start <= -16: already in place on the first frame (only the idle float).
export function cardMotion(frame: number, start: number, seed = 0): CSSProperties {
  const t = frame - start;
  const p = interpolate(t, [0, 16], [0, 1], { ...clampAll, easing: OUT });
  const scale = interpolate(t, [0, 11, 16], [0.8, 1.03, 1], clampAll);
  const y = interpolate(p, [0, 1], [480, 0]);
  const rotX = interpolate(p, [0, 1], [8, 0]) + Math.sin((frame + seed) / 30) * 1.4;
  const rotY = interpolate(p, [0, 1], [-12, 0]) + Math.sin((frame + seed) / 26) * 2.2;
  const float = Math.sin((frame + seed) / 14) * 8;
  const rotZ = Math.sin((frame + seed) / 19) * 0.6;
  return {
    opacity: interpolate(t, [0, 4], [0, 1], clampAll),
    transform: `perspective(1200px) translateY(${y + float}px) rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg) scale(${scale})`,
  };
}

// A pill / icon popping in with a spring overshoot.
export function usePop(start: number) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - start, fps, config: { damping: 12, stiffness: 180 } });
  return {
    scale: interpolate(s, [0, 1], [0.5, 1]),
    opacity: interpolate(frame - start, [0, 3], [0, 1], clampAll),
  };
}

// The scene's camera: push in 1.00 → 1.04, with a punch on key frames.
export function Camera({ duration, punchAt, children }: { duration: number; punchAt?: number[]; children: ReactNode }) {
  const frame = useCurrentFrame();
  let s = interpolate(frame, [0, duration], [1, 1.04], clampAll);
  for (const p of punchAt ?? []) s += interpolate(frame, [p - 1, p + 1, p + 9], [0, 0.03, 0], clampAll);
  return <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: "515px 640px" }}>{children}</AbsoluteFill>;
}

// Shown from `from` until `to`: leaves by shrinking/fading in 8 frames,
// arrives (if from > 0) like a card from depth.
export function Swap({ from = -100, to = 99999, children }: { from?: number; to?: number; children: ReactNode }) {
  const frame = useCurrentFrame();
  if (frame < from || frame > to + 8) return null;
  const out = interpolate(frame, [to, to + 8], [1, 0], { ...clampAll, easing: Easing.in(Easing.cubic) });
  const inn = from < 0 ? 1 : interpolate(frame, [from, from + 12], [0, 1], { ...clampAll, easing: OUT });
  return (
    <AbsoluteFill
      style={{
        opacity: out * interpolate(inn, [0, 0.3], [0, 1], clampAll),
        transform: `translateY(${(1 - out) * -40 + (1 - inn) * 120}px) scale(${(0.9 + out * 0.1) * (0.86 + inn * 0.14)})`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
}

// ── A tag pill (Builder / People person / Field expert) ─────────────────────
export function Tag({
  at,
  text,
  color,
  icon,
  light = false,
  size = 50,
  lit = true,
  style,
}: {
  at: number;
  text: string;
  color: string;
  icon?: ReactNode;
  light?: boolean;
  size?: number;
  lit?: boolean;
  style?: CSSProperties;
}) {
  const c = useBrand();
  const frame = useCurrentFrame();
  const pop = usePop(at);
  if (frame < at) return null;
  const h = size * 1.9;
  const float = Math.sin((frame + at * 7) / 14) * 5;
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: size * 0.34,
        height: h,
        padding: `0 ${size * 0.8}px 0 ${size * 0.3}px`,
        borderRadius: h / 2,
        background: lit ? color : light ? "#ffffff" : "rgba(255,255,255,0.08)",
        border: lit ? "none" : light ? "1.5px solid rgba(20,30,60,0.08)" : "1.5px solid rgba(255,255,255,0.16)",
        boxShadow: lit
          ? `0 10px 24px ${color}55, 0 0 60px ${color}66`
          : light
            ? "0 10px 30px rgba(20,30,60,0.12)"
            : "0 10px 30px rgba(0,0,0,0.4)",
        opacity: pop.opacity,
        transform: `translateY(${float}px) scale(${pop.scale})`,
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      <div
        style={{
          width: h - size * 0.5,
          height: h - size * 0.5,
          borderRadius: "50%",
          background: lit ? "rgba(255,255,255,0.22)" : `${color}22`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon}
      </div>
      <span
        style={{
          fontFamily: c.fontUi,
          fontWeight: 800,
          fontSize: size,
          color: lit ? "#ffffff" : light ? LIGHT_TEXT : "#ffffff",
          letterSpacing: -0.5,
        }}
      >
        {text}
      </span>
    </div>
  );
}

// ── The dock: the video's three jobs, the active one ringed ────────────────
export type JobId = "fde" | "eng" | "trainer";
export const JOBS: { id: JobId; color: string }[] = [
  { id: "fde", color: SCENE_COLORS.blue },
  { id: "eng", color: SCENE_COLORS.purple },
  { id: "trainer", color: SCENE_COLORS.teal },
];
export function JobIcon({ id, size, color }: { id: JobId; size: number; color: string }) {
  if (id === "fde") return <PeopleIcon size={size} color={color} />;
  if (id === "eng") return <BlocksIcon size={size} color={color} />;
  return <CheckListIcon size={size} color={color} />;
}

export function Dock({
  active,
  activeAt = 0,
  color,
  light = false,
  top = 976,
}: {
  active: JobId;
  activeAt?: number;
  color: string;
  light?: boolean;
  top?: number;
}) {
  const frame = useCurrentFrame();
  const size = 96;
  const lit = interpolate(frame, [activeAt, activeAt + 6], [0, 1], clampAll);
  const bump = interpolate(frame, [activeAt, activeAt + 4, activeAt + 12], [0, 0.12, 0], clampAll);
  return (
    <div
      style={{
        position: "absolute",
        left: ZONE.left,
        width: ZONE.width,
        top,
        display: "flex",
        justifyContent: "center",
        gap: 30,
      }}
    >
      {JOBS.map((j) => {
        const on = j.id === active;
        const a = on ? lit : 0;
        return (
          <div
            key={j.id}
            style={{
              width: size,
              height: size,
              borderRadius: 28,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: light ? "#ffffff" : "rgba(255,255,255,0.07)",
              border: on
                ? `3px solid ${a > 0.5 ? color : light ? "rgba(20,30,60,0.08)" : "rgba(255,255,255,0.14)"}`
                : light
                  ? "3px solid rgba(20,30,60,0.06)"
                  : "3px solid rgba(255,255,255,0.12)",
              boxShadow: `${light ? "0 10px 26px rgba(20,30,60,0.12)" : "0 10px 26px rgba(0,0,0,0.45)"}${
                a > 0 ? `, 0 0 ${50 * a}px ${color}aa` : ""
              }`,
              transform: `scale(${1 + (on ? bump : 0)})`,
              opacity: on ? 1 : 0.55,
            }}
          >
            <JobIcon
              id={j.id}
              size={52}
              color={on && a > 0.5 ? color : light ? LIGHT_TEXT_SOFT : "rgba(255,255,255,0.75)"}
            />
          </div>
        );
      })}
    </div>
  );
}

// ── A small source pill: "Indeed · Business Insider" ────────────────────────
export function SourcePill({
  at,
  logo,
  text,
  top,
  light = false,
}: {
  at: number;
  logo?: string;
  text: string;
  top: number;
  light?: boolean;
}) {
  const c = useBrand();
  const pop = usePop(at);
  const frame = useCurrentFrame();
  if (frame < at) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: ZONE.left,
        width: ZONE.width,
        top,
        display: "flex",
        justifyContent: "center",
        opacity: pop.opacity,
        transform: `scale(${pop.scale})`,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          height: 76,
          padding: "0 32px",
          borderRadius: 38,
          background: light ? "#ffffff" : "rgba(255,255,255,0.08)",
          border: light ? "1.5px solid rgba(20,30,60,0.08)" : "1.5px solid rgba(255,255,255,0.16)",
          boxShadow: light ? "0 10px 30px rgba(20,30,60,0.1)" : "0 10px 30px rgba(0,0,0,0.35)",
          whiteSpace: "nowrap",
        }}
      >
        {logo ? (
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              background: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Img src={asset(logo)} style={{ width: 34, height: 34 }} />
          </div>
        ) : null}
        <span style={{ fontFamily: c.fontUi, fontWeight: 700, fontSize: 36, color: light ? LIGHT_TEXT_SOFT : "rgba(255,255,255,0.8)" }}>
          {text}
        </span>
      </div>
    </div>
  );
}

// ── The ranking card: "Jobs on the Rise 2026", one rank flipping in ────────
export function RankCard({
  rank,
  job,
  flipAt,
  color,
  start = -30,
}: {
  rank: number;
  job: string;
  flipAt: number;
  color: string;
  start?: number;
}) {
  const c = useBrand();
  const frame = useCurrentFrame();
  const w = 770;
  const flip = interpolate(frame, [flipAt - 8, flipAt], [0, 1], { ...clampAll, easing: Easing.inOut(Easing.cubic) });
  const shown = flip >= 0.5;
  const angle = shown ? (1 - flip) * -90 : flip * 90;
  const glowOn = interpolate(frame, [flipAt, flipAt + 8], [0, 1], clampAll);
  return (
    <div style={{ position: "absolute", left: ZONE.left, top: 340, width: w, ...cardMotion(frame, start, 11) }}>
      <div style={{ ...glass(w, false, color), padding: "44px 48px 52px", boxSizing: "border-box" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <TrendIcon size={54} color={color} />
          <div style={{ fontFamily: c.fontUi, fontWeight: 800, fontSize: 50, color: "#fff", letterSpacing: -0.5 }}>
            Jobs on the Rise 2026
          </div>
        </div>
        <div style={{ fontFamily: c.fontUi, fontWeight: 600, fontSize: 36, color: "rgba(255,255,255,0.6)", marginTop: 8, marginLeft: 72 }}>
          LinkedIn · US
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 30, marginTop: 44 }}>
          <div
            style={{
              fontFamily: c.fontUi,
              fontWeight: 900,
              fontSize: 196,
              lineHeight: 1,
              color: glowOn > 0.5 ? color : "rgba(255,255,255,0.9)",
              textShadow: `0 0 ${60 * glowOn}px ${color}`,
              letterSpacing: -6,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            #{rank}
          </div>
          <div style={{ flex: 1, perspective: 900 }}>
            <div
              style={{
                height: 230,
                borderRadius: 34,
                background: shown ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.05)",
                border: `2px solid ${shown ? `${color}` : "rgba(255,255,255,0.12)"}`,
                boxShadow: shown ? `0 0 60px ${color}55` : "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "0 12px",
                transform: `rotateX(${angle}deg)`,
                textAlign: "center",
              }}
            >
              {shown ? (
                <span style={{ fontFamily: c.fontUi, fontWeight: 800, fontSize: job.length > 14 ? 42 : 58, lineHeight: 1.15, color: "#fff" }}>
                  {/* "Data annotator / AI trainer" → two clean lines */}
                  {job.split(" / ").map((part, i, all) => (
                    <div key={i}>{i < all.length - 1 ? `${part} /` : part}</div>
                  ))}
                </span>
              ) : (
                <span style={{ fontFamily: c.fontUi, fontWeight: 900, fontSize: 90, color: "rgba(255,255,255,0.35)" }}>?</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Small drawn icons (no real picture exists for these) ────────────────────
type IconProps = { size: number; color: string; stroke?: number };
const svgBase = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 48 48",
  fill: "none",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});
export function PeopleIcon({ size, color, stroke = 3.6 }: IconProps) {
  return (
    <svg {...svgBase(size)} stroke={color} strokeWidth={stroke}>
      <circle cx="17" cy="16" r="6" />
      <circle cx="33" cy="16" r="6" />
      <path d="M5 38c0-7 5-12 12-12 4 0 7 2 9 4M22 38c0-7 5-12 11-12s11 5 11 12" />
    </svg>
  );
}
export function UserIcon({ size, color, stroke = 3.6 }: IconProps) {
  return (
    <svg {...svgBase(size)} stroke={color} strokeWidth={stroke}>
      <circle cx="24" cy="16" r="8" />
      <path d="M9 41c0-9 7-15 15-15s15 6 15 15" />
    </svg>
  );
}
export function BlocksIcon({ size, color, stroke = 3.6 }: IconProps) {
  return (
    <svg {...svgBase(size)} stroke={color} strokeWidth={stroke}>
      <rect x="7" y="29" width="34" height="11" rx="3" />
      <rect x="11" y="16" width="14" height="11" rx="3" />
      <rect x="27" y="16" width="10" height="11" rx="3" />
      <rect x="17" y="4" width="14" height="10" rx="3" />
    </svg>
  );
}
export function CheckListIcon({ size, color, stroke = 3.6 }: IconProps) {
  return (
    <svg {...svgBase(size)} stroke={color} strokeWidth={stroke}>
      <path d="M6 12l4 4 7-8M6 30l4 4 7-8M24 12h18M24 30h18" />
    </svg>
  );
}
export function GearIcon({ size, color, stroke = 3.6 }: IconProps) {
  return (
    <svg {...svgBase(size)} stroke={color} strokeWidth={stroke}>
      <circle cx="24" cy="24" r="7" />
      <path d="M24 4v7M24 37v7M4 24h7M37 24h7M10 10l5 5M33 33l5 5M38 10l-5 5M15 33l-5 5" />
    </svg>
  );
}
export function ChipIcon({ size, color, stroke = 3.6 }: IconProps) {
  return (
    <svg {...svgBase(size)} stroke={color} strokeWidth={stroke}>
      <rect x="12" y="12" width="24" height="24" rx="4" />
      <path d="M18 6v6M30 6v6M18 36v6M30 36v6M6 18h6M6 30h6M36 18h6M36 30h6" />
    </svg>
  );
}
export function CheckIcon({ size, color, stroke = 5 }: IconProps) {
  return (
    <svg {...svgBase(size)} stroke={color} strokeWidth={stroke}>
      <path d="M11 25l9 9 17-19" />
    </svg>
  );
}
export function XIcon({ size, color, stroke = 5 }: IconProps) {
  return (
    <svg {...svgBase(size)} stroke={color} strokeWidth={stroke}>
      <path d="M13 13l22 22M35 13L13 35" />
    </svg>
  );
}
export function BoltIcon({ size, color, stroke = 3.6 }: IconProps) {
  return (
    <svg {...svgBase(size)} stroke={color} strokeWidth={stroke}>
      <path d="M27 4 9 28h14l-3 16 18-24H24l3-16z" />
    </svg>
  );
}
export function SparkIcon({ size, color, stroke = 3.6 }: IconProps) {
  return (
    <svg {...svgBase(size)} stroke={color} strokeWidth={stroke}>
      <path d="M24 5c1 10 5 14 15 15-10 1-14 5-15 15-1-10-5-14-15-15 10-1 14-5 15-15zM38 33c.5 4 2 5.5 6 6-4 .5-5.5 2-6 6-.5-4-2-5.5-6-6 4-.5 5.5-2 6-6z" />
    </svg>
  );
}
export function TrendIcon({ size, color, stroke = 4 }: IconProps) {
  return (
    <svg {...svgBase(size)} stroke={color} strokeWidth={stroke}>
      <path d="M5 36l13-13 8 8 17-17M31 14h12v12" />
    </svg>
  );
}
export function BookIcon({ size, color, stroke = 3.6 }: IconProps) {
  return (
    <svg {...svgBase(size)} stroke={color} strokeWidth={stroke}>
      <path d="M24 12c-5-4-12-5-18-4v28c6-1 13 0 18 4 5-4 12-5 18-4V8c-6-1-13 0-18 4zM24 12v28" />
    </svg>
  );
}
export function CursorIcon({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48">
      <path d="M10 5l26 20-11 2 7 13-6 3-7-13-9 8z" fill={color} stroke="#1b1d22" strokeWidth={2.5} strokeLinejoin="round" />
    </svg>
  );
}

export { DARK_BG, LIGHT_BG, LIGHT_TEXT, LIGHT_TEXT_SOFT, SCENE_COLORS };
