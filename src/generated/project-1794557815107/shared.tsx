import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DARK_BG, LIGHT_BG, LIGHT_TEXT, LIGHT_TEXT_SOFT, SCENE_COLORS, asset, useBrand } from "../../video/brand/kit";

// ── Real pictures fetched for this video ────────────────────────────────────
export const INDEED_LOGO = "/assets/agent/project-1794557815107/indeed.svg";
export const CLAUDE_LOGO = "/assets/agent/project-1794557815107/claude.svg";
// businessinsider.com home page (2560x1600) – only its wordmark is shown, cropped.
export const BI_HOME = "/assets/agent/project-1794557815107/bi-home.png";
// claude.com/product/overview, dark (2560x1600) – a real AI tool's page.
export const CLAUDE_PAGE = "/assets/agent/project-1794557815107/claude-home.png";

export const clampAll = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const ZONE = { left: 130, width: 770, center: 515, top: 250, bottom: 1080 };
export const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

export function countUp(frame: number, from: number, to: number, start: number, dur = 24) {
  return interpolate(frame, [start, start + dur], [from, to], { ...clampAll, easing: Easing.out(Easing.cubic) });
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
          opacity: light ? breathe * 0.6 : breathe,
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
          left: -600,
          right: -600,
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
export function cardMotion(frame: number, start: number, seed = 0, amp = 1): CSSProperties {
  const t = frame - start;
  const p = interpolate(t, [0, 16], [0, 1], { ...clampAll, easing: OUT });
  const scale = interpolate(t, [0, 11, 16], [0.8, 1.03, 1], clampAll);
  const y = interpolate(p, [0, 1], [480, 0]);
  const rotX = interpolate(p, [0, 1], [8, 0]) + Math.sin((frame + seed) / 30) * 1.4 * amp;
  const rotY = interpolate(p, [0, 1], [-12, 0]) + Math.sin((frame + seed) / 26) * 2.2 * amp;
  const float = Math.sin((frame + seed) / 14) * 8 * amp;
  const rotZ = Math.sin((frame + seed) / 19) * 0.6 * amp;
  return {
    opacity: interpolate(t, [0, 4], [0, 1], clampAll),
    transform: `perspective(1200px) translateY(${y + float}px) rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg) scale(${scale})`,
  };
}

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

// ── The Business Insider wordmark, cropped from the real home page ─────────
export function BIWordmark({ height }: { height: number }) {
  // crop box in the 2560x1600 screenshot: x 680–1865, y 700–836
  const s = height / 136;
  return (
    <div style={{ width: 1185 * s, height, overflow: "hidden", position: "relative", flexShrink: 0 }}>
      <Img
        src={asset(BI_HOME)}
        style={{ position: "absolute", width: 2560 * s, height: 1600 * s, left: -680 * s, top: -700 * s, maxWidth: "none", filter: "brightness(1.6) contrast(1.4)" }}
      />
    </div>
  );
}

// ── The dock: the video's one thread, the active step ringed ──────────────
export type StepId = "job" | "does" | "suits" | "start";
const STEPS: StepId[] = ["job", "does", "suits", "start"];
export function StepIcon({ id, size, color }: { id: StepId; size: number; color: string }) {
  if (id === "job") return <BriefcaseIcon size={size} color={color} />;
  if (id === "does") return <BoltIcon size={size} color={color} />;
  if (id === "suits") return <PeopleIcon size={size} color={color} />;
  return <FlagIcon size={size} color={color} />;
}

export const DOCK_TOP = 984;
export function Dock({
  active,
  activeAt = 0,
  color,
  light = false,
}: {
  active: StepId;
  activeAt?: number;
  color: string;
  light?: boolean;
}) {
  const frame = useCurrentFrame();
  const size = 88;
  const lit = interpolate(frame, [activeAt, activeAt + 6], [0, 1], clampAll);
  const bump = interpolate(frame, [activeAt, activeAt + 4, activeAt + 12], [0, 0.12, 0], clampAll);
  return (
    <div style={{ position: "absolute", left: ZONE.left, width: ZONE.width, top: DOCK_TOP, display: "flex", justifyContent: "center", gap: 28 }}>
      {STEPS.map((id) => {
        const on = id === active;
        const a = on ? lit : 0;
        return (
          <div
            key={id}
            style={{
              width: size,
              height: size,
              borderRadius: 26,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: light ? "#ffffff" : "rgba(255,255,255,0.07)",
              border: on
                ? `3px solid ${a > 0.5 ? color : light ? "rgba(20,30,60,0.08)" : "rgba(255,255,255,0.14)"}`
                : light
                  ? "3px solid rgba(20,30,60,0.06)"
                  : "3px solid rgba(255,255,255,0.12)",
              boxShadow: `${light ? "0 10px 26px rgba(20,30,60,0.12)" : "0 10px 26px rgba(0,0,0,0.45)"}${a > 0 ? `, 0 0 ${50 * a}px ${color}aa` : ""}`,
              transform: `scale(${1 + (on ? bump : 0)})`,
              opacity: on ? 1 : 0.55,
            }}
          >
            <StepIcon id={id} size={46} color={on && a > 0.5 ? color : light ? LIGHT_TEXT_SOFT : "rgba(255,255,255,0.75)"} />
          </div>
        );
      })}
    </div>
  );
}

// ── Stopwatch dial (no digits – the arc is the time) ───────────────────────
// `sweep` 0..1 = how far round the arc has run; `ghost` = an earlier run.
export function Stopwatch({
  size,
  sweep,
  color,
  ghost,
  light = false,
}: {
  size: number;
  sweep: number;
  color: string;
  ghost?: number;
  light?: boolean;
}) {
  const r = 40;
  const C = 2 * Math.PI * r;
  const angle = sweep * 360;
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: light ? "#ffffff" : "rgba(20,24,36,0.88)",
        border: light ? "1.5px solid rgba(20,30,60,0.08)" : "1.5px solid rgba(255,255,255,0.18)",
        boxShadow: light
          ? `0 14px 40px rgba(20,30,60,0.16), 0 0 70px ${color}33`
          : `0 14px 40px rgba(0,0,0,0.5), 0 0 70px ${color}55`,
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: size / 2 - size * 0.08,
          top: -size * 0.11,
          width: size * 0.16,
          height: size * 0.1,
          borderRadius: size * 0.03,
          background: light ? "#d6dae2" : "rgba(255,255,255,0.4)",
        }}
      />
      <svg width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", left: 0, top: 0 }}>
        <circle cx="50" cy="50" r={r} fill="none" stroke={light ? "rgba(20,30,60,0.08)" : "rgba(255,255,255,0.1)"} strokeWidth="9" />
        {ghost !== undefined ? (
          <circle
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke={light ? "rgba(20,30,60,0.16)" : "rgba(255,255,255,0.25)"}
            strokeWidth="9"
            strokeDasharray={`${C * ghost} ${C}`}
            transform="rotate(-90 50 50)"
          />
        ) : null}
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={`${C * sweep} ${C}`}
          transform="rotate(-90 50 50)"
        />
        <line
          x1="50"
          y1="50"
          x2="50"
          y2="20"
          stroke={light ? LIGHT_TEXT : "#ffffff"}
          strokeWidth="4.5"
          strokeLinecap="round"
          transform={`rotate(${angle} 50 50)`}
        />
        <circle cx="50" cy="50" r="5" fill={light ? LIGHT_TEXT : "#ffffff"} />
      </svg>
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
export function BriefcaseIcon({ size, color, stroke = 3.6 }: IconProps) {
  return (
    <svg {...svgBase(size)} stroke={color} strokeWidth={stroke}>
      <rect x="6" y="15" width="36" height="25" rx="4" />
      <path d="M17 15v-4a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4M6 26h36" />
    </svg>
  );
}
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
export function BoltIcon({ size, color, stroke = 3.6 }: IconProps) {
  return (
    <svg {...svgBase(size)} stroke={color} strokeWidth={stroke}>
      <path d="M27 4 9 28h14l-3 16 18-24H24l3-16z" />
    </svg>
  );
}
export function FlagIcon({ size, color, stroke = 3.6 }: IconProps) {
  return (
    <svg {...svgBase(size)} stroke={color} strokeWidth={stroke}>
      <path d="M10 44V6M10 8h26l-5 8 5 8H10" />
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
export function TrendIcon({ size, color, stroke = 4 }: IconProps) {
  return (
    <svg {...svgBase(size)} stroke={color} strokeWidth={stroke}>
      <path d="M5 36l13-13 8 8 17-17M31 14h12v12" />
    </svg>
  );
}
export function CalendarIcon({ size, color, stroke = 3.6 }: IconProps) {
  return (
    <svg {...svgBase(size)} stroke={color} strokeWidth={stroke}>
      <rect x="6" y="9" width="36" height="33" rx="4" />
      <path d="M6 19h36M16 5v8M32 5v8" />
    </svg>
  );
}
export function LaptopCodeIcon({ size, color, stroke = 3.4 }: IconProps) {
  return (
    <svg {...svgBase(size)} stroke={color} strokeWidth={stroke}>
      <rect x="9" y="9" width="30" height="21" rx="2.5" />
      <path d="M4 38h40l-3-6H7z" />
      <path d="M20 15l-4 4.5 4 4.5M28 15l4 4.5-4 4.5" />
    </svg>
  );
}
export function HandshakeIcon({ size, color, stroke = 3.4 }: IconProps) {
  return (
    <svg {...svgBase(size)} stroke={color} strokeWidth={stroke}>
      <path d="M3 16l7-4 6 3M45 16l-7-4-9 4-7 6a3 3 0 0 0 4 4l6-4 9 8" />
      <path d="M10 12l-6 16 4 3M38 12l6 16-5 4" />
      <path d="M8 31l4 4M13 27l6 6 3 3M18 24l7 7 3 3M33 30l-5 5" />
    </svg>
  );
}
export function PlugIcon({ size, color, stroke = 3.6 }: IconProps) {
  return (
    <svg {...svgBase(size)} stroke={color} strokeWidth={stroke}>
      <path d="M17 4v10M31 4v10M11 14h26v8a13 13 0 0 1-26 0z" />
    </svg>
  );
}

export { DARK_BG, LIGHT_BG, LIGHT_TEXT, LIGHT_TEXT_SOFT, SCENE_COLORS };
