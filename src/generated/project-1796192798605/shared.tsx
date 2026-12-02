import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, useCurrentFrame } from "remotion";
import {
  asset,
  DARK_BG,
  LIGHT_BG,
  LIGHT_TEXT,
  LIGHT_TEXT_SOFT,
  MONO,
  SCENE_COLORS,
  useBrand,
} from "../../video/brand/kit";

// Shared look of "My agent checks its own video" (style: depth).
// Picture zone: x 130–900, y 250–1080 (centre 515).

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const EASE = Easing.bezier(0.16, 1, 0.3, 1);
export const FPS = 30;
export const CX = 515;

export const RED = "#ff3b5c";
export const GREEN = "#22c55e";
export const COL = SCENE_COLORS;
export { LIGHT_TEXT, LIGHT_TEXT_SOFT };

const A = "/assets/agent/project-1796192798605/";
// Real final frames of a finished TikMaker video (rendered, 540x960).
export const FRAMES = [1, 2, 3, 4, 5, 6].map((i) => asset(`${A}fin-${i}.png`));
export const TIKTOK_LOGO = asset(`${A}tiktok.svg`);
export const CLAUDE_LOGO = asset(`${A}claude.svg`);

/** 0→1 over `len` frames from `start`, eased. */
export const prog = (frame: number, start: number, len = 14, ease = EASE) =>
  interpolate(frame, [start, start + len], [0, 1], { ...clamp, easing: ease });

/** A springy pop: 0 before `start`, overshoots a little, settles at 1. */
export const pop = (frame: number, start: number, damping = 12, stiffness = 180) =>
  spring({ frame: frame - start, fps: FPS, config: { damping, stiffness } });

// ───────────────────────── background ─────────────────────────

export function Background({
  color,
  light = false,
  x = 540,
  y = 640,
  fromX = 540,
  fromY = 640,
  size = 1300,
  children,
}: {
  color: string;
  light?: boolean;
  x?: number;
  y?: number;
  fromX?: number;
  fromY?: number;
  size?: number;
  children?: ReactNode;
}) {
  const frame = useCurrentFrame();
  const breathe = 0.45 + Math.sin(frame / 24) * 0.1;
  const dx = Math.sin(frame / 40) * 50;
  const dy = Math.cos(frame / 52) * 30;
  // the glow moves in from where the last scene's glow was
  const arrive = prog(frame, 0, 14);
  const gx = interpolate(arrive, [0, 1], [fromX, x]) + dx;
  const gy = interpolate(arrive, [0, 1], [fromY, y]) + dy;
  return (
    <AbsoluteFill style={{ background: light ? LIGHT_BG : DARK_BG, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: gx - size / 2,
          top: gy - size / 2,
          width: size,
          height: size,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${color} 0%, ${color}00 65%)`,
          opacity: light ? breathe * 0.6 : breathe,
          filter: "blur(30px)",
        }}
      />
      {children}
      <AbsoluteFill
        style={{
          background: light
            ? "radial-gradient(ellipse at 50% 40%, transparent 55%, rgba(20,30,60,0.08) 100%)"
            : "radial-gradient(ellipse at 50% 40%, transparent 45%, rgba(0,0,0,0.6) 100%)",
        }}
      />
    </AbsoluteFill>
  );
}

/** A giant faint motif behind everything. */
export function Motif({
  children,
  light,
  x = 540,
  y = 660,
  size = 620,
  rotate = -8,
}: {
  children: ReactNode;
  light?: boolean;
  x?: number;
  y?: number;
  size?: number;
  rotate?: number;
}) {
  const frame = useCurrentFrame();
  const c = useBrand();
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        translate: "-50% -50%",
        rotate: `${rotate + Math.sin(frame / 60) * 1.2}deg`,
        fontFamily: c.fontUi,
        fontWeight: 800,
        fontSize: size,
        lineHeight: 1,
        whiteSpace: "nowrap",
        color: light ? LIGHT_TEXT : "#ffffff",
        opacity: light ? 0.05 : 0.06,
        filter: "blur(8px)",
      }}
    >
      {children}
    </div>
  );
}

/** A real frame, blurred and tilted at the side, for depth. */
export function SideFrame({ src, side, y, light }: { src: string; side: "left" | "right"; y: number; light?: boolean }) {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        top: y + Math.sin(frame / 30 + (side === "left" ? 0 : 2)) * 10,
        [side]: -150,
        width: 320,
        height: 569,
        borderRadius: 34,
        overflow: "hidden",
        transform: `perspective(1200px) rotateY(${side === "left" ? 28 : -28}deg) rotateZ(${side === "left" ? -5 : 5}deg)`,
        filter: "blur(10px)",
        opacity: light ? 0.35 : 0.45,
      }}
    >
      <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
  );
}

// ───────────────────────── camera ─────────────────────────

/** Slow push-in over the scene and a +3 % punch on `punchAt`. */
export function Camera({ duration, punchAt = -100, children }: { duration: number; punchAt?: number; children: ReactNode }) {
  const frame = useCurrentFrame();
  const push = interpolate(frame, [0, duration], [1, 1.04], clamp);
  const punch = interpolate(frame, [punchAt, punchAt + 2, punchAt + 10], [0, 0.03, 0], clamp);
  return (
    <AbsoluteFill style={{ scale: `${push + punch}`, transformOrigin: `${CX}px 660px` }}>{children}</AbsoluteFill>
  );
}

// ───────────────────────── glass ─────────────────────────

export const glass = (light: boolean | undefined, radius = 52): CSSProperties =>
  light
    ? {
        background: "rgba(255,255,255,0.92)",
        border: "1.5px solid rgba(255,255,255,1)",
        borderRadius: radius,
        boxShadow: "0 6px 14px rgba(20,30,60,0.06), 0 24px 60px rgba(20,30,60,0.14)",
      }
    : {
        background: "linear-gradient(180deg, rgba(255,255,255,0.11), rgba(255,255,255,0.05))",
        border: "1.5px solid rgba(255,255,255,0.14)",
        borderTopColor: "rgba(255,255,255,0.26)",
        borderRadius: radius,
        backdropFilter: "blur(18px)",
        boxShadow: "0 8px 16px rgba(0,0,0,0.25), 0 32px 80px rgba(0,0,0,0.5)",
      };

// ───────────────────────── the phone ─────────────────────────

export const BEZEL = 14;
// The centred phone of scenes 5–8 (above the dock).
export const PHONE_C = { screenH: 610, y: 278 };
/** Outer size of a phone whose screen is `screenH` tall (9:16). */
export const phoneSize = (screenH: number) => ({
  w: (screenH * 9) / 16 + BEZEL * 2,
  h: screenH + BEZEL * 2,
});

/**
 * A phone: black bezel, a 9:16 screen. `children` draw over the screen (zones,
 * glows); the screen is `screenH` tall. Positioned by its top-left corner.
 */
export function Phone({
  x,
  y,
  screenH,
  src,
  children,
  style,
  glow,
}: {
  x: number;
  y: number;
  screenH: number;
  src?: ReactNode;
  children?: ReactNode;
  style?: CSSProperties;
  glow?: string;
}) {
  const { w, h } = phoneSize(screenH);
  const sw = (screenH * 9) / 16;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        borderRadius: 58,
        background: "linear-gradient(160deg, #2a2d35, #0c0d11 40%, #1a1c22)",
        border: "2px solid rgba(255,255,255,0.18)",
        boxShadow: `0 10px 20px rgba(0,0,0,0.3), 0 40px 90px rgba(0,0,0,0.55)${glow ? `, 0 0 90px ${glow}55` : ""}`,
        boxSizing: "border-box",
        ...style,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: BEZEL - 2,
          top: BEZEL - 2,
          width: sw,
          height: screenH,
          borderRadius: 44,
          overflow: "hidden",
          background: "#000",
        }}
      >
        {src}
        {children}
        {/* the notch island */}
        <div
          style={{
            position: "absolute",
            left: sw / 2 - 48,
            top: 12,
            width: 96,
            height: 26,
            borderRadius: 13,
            background: "#000",
          }}
        />
      </div>
    </div>
  );
}

/** A real frame filling a phone screen. */
export function Shot({ src, style }: { src: string; style?: CSSProperties }) {
  return <Img src={src} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", ...style }} />;
}

// TikTok covers the top 13 % and a column on the right (180 of 1080 px).
export const TOP_BAND = 0.13;
export const RIGHT_COL = 180 / 1080;
export const RIGHT_FROM = 0.36;
export const RIGHT_TO = 0.86;

const stripes = (alpha: number) =>
  `repeating-linear-gradient(135deg, rgba(255,59,92,${alpha}) 0 14px, rgba(255,59,92,${alpha * 0.55}) 14px 28px)`;

/**
 * TikTok's top bar and button column over a phone screen, as shaded red zones.
 * `top`/`right` 0..1 – how far each has slid in; `hot*` 0..1 – a brighter pulse.
 */
export function Zones({
  w,
  h,
  top,
  right,
  hotTop = 0,
  hotRight = 0,
  label,
}: {
  w: number;
  h: number;
  top: number;
  right: number;
  hotTop?: number;
  hotRight?: number;
  label?: ReactNode;
}) {
  const bandH = h * TOP_BAND;
  const colW = w * RIGHT_COL;
  const icon = colW * 0.62;
  return (
    <>
      {top > 0 ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: w,
            height: bandH,
            translate: `0px ${(top - 1) * bandH * 1.2}px`,
            background: stripes(0.42 + hotTop * 0.3),
            borderBottom: `3px solid ${RED}`,
            boxShadow: `0 0 ${20 + hotTop * 40}px ${RED}${hotTop > 0.3 ? "cc" : "66"}`,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            paddingBottom: bandH * 0.12,
            boxSizing: "border-box",
            gap: 14,
          }}
        >
          {label ?? (
            <Img src={TIKTOK_LOGO} style={{ width: bandH * 0.42, height: bandH * 0.42, opacity: 0.95 }} />
          )}
        </div>
      ) : null}
      {right > 0 ? (
        <div
          style={{
            position: "absolute",
            left: w - colW,
            top: h * RIGHT_FROM,
            width: colW,
            height: h * (RIGHT_TO - RIGHT_FROM),
            translate: `${(1 - right) * colW * 1.3}px 0px`,
            background: stripes(0.42 + hotRight * 0.3),
            borderLeft: `3px solid ${RED}`,
            borderRadius: "16px 0 0 16px",
            boxShadow: `0 0 ${20 + hotRight * 40}px ${RED}${hotRight > 0.3 ? "cc" : "66"}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-evenly",
          }}
        >
          <HeartIcon size={icon} />
          <BubbleIcon size={icon} />
          <ShareIcon size={icon} />
        </div>
      ) : null}
    </>
  );
}

function HeartIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.7 1.3 5.3 3.2 1.6-1.9 3.1-3.2 5.3-3.2 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z" fill="#fff" />
    </svg>
  );
}
function BubbleIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M12 3.5c5 0 9 3.3 9 7.5s-4 7.5-9 7.5c-1 0-2-.1-2.9-.4L4.5 20l1.2-3.6C4 15 3 13.1 3 11c0-4.2 4-7.5 9-7.5z" fill="#fff" />
    </svg>
  );
}
function ShareIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M13 4l9 8-9 8v-4.6C7.5 15.4 4.2 17 2 21c.6-6 3.6-11 11-12V4z" fill="#fff" />
    </svg>
  );
}

// ───────────────────────── icons ─────────────────────────

export function WarnIcon({ size, color = RED }: { size: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
      <path d="M12 2.8 1.8 20.5h20.4z" fill={color} stroke={color} strokeWidth={1.6} strokeLinejoin="round" />
      <path d="M12 9v5.2" stroke="#fff" strokeWidth={2.6} strokeLinecap="round" />
      <circle cx="12" cy="17.4" r="1.5" fill="#fff" />
    </svg>
  );
}

export function CheckIcon({ size, color = "#fff", stroke = 3.4 }: { size: number; color?: string; stroke?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
      <path d="M4.5 12.5l4.8 4.8L19.5 7" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function EdgesIcon({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="5" y="2.5" width="14" height="19" rx="2.5" stroke={color} strokeWidth={2} />
      <path d="M5.5 7h13" stroke={color} strokeWidth={2.4} />
      <path d="M16 10v8" stroke={color} strokeWidth={2.4} strokeLinecap="round" />
    </svg>
  );
}
export function SizeIcon({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M3 19 8 5l5 14M4.8 14h6.4" stroke={color} strokeWidth={2.3} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 19l3-8 3 8M15.9 16.5h4.2" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
export function FocusIcon({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="3.4" fill={color} />
      <circle cx="12" cy="12" r="8" stroke={color} strokeWidth={2} />
      <path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </svg>
  );
}

// ───────────────────────── the 3-check dock ─────────────────────────

export const CHECKS = [
  { label: "Edges", Icon: EdgesIcon },
  { label: "Size", Icon: SizeIcon },
  { label: "Focus", Icon: FocusIcon },
] as const;

export const DOCK_TOP = 966;

/**
 * The video's dock: three numbered slots for the three checks, the same place
 * in scenes 5–8. `done[i]` 0..1 – slot i ticked green; `active` – the ringed
 * one; `show[i]` – the slot's entrance (0..1); `allLit` 0..1 – the final glow.
 */
export function Dock({
  done,
  active = -1,
  show = [1, 1, 1],
  light,
  allLit = 0,
}: {
  done: number[];
  active?: number;
  show?: number[];
  light?: boolean;
  allLit?: number;
}) {
  const frame = useCurrentFrame();
  const c = useBrand();
  return (
    <div
      style={{
        position: "absolute",
        left: 130,
        width: 770,
        top: DOCK_TOP,
        display: "flex",
        justifyContent: "center",
        gap: 24,
      }}
    >
      {CHECKS.map((chk, i) => {
        const d = done[i] ?? 0;
        const s = show[i] ?? 1;
        const on = i === active;
        const pulse = on ? 0.6 + Math.sin(frame / 8) * 0.25 : 0;
        const tone = d > 0.5 ? GREEN : on ? c.accent : light ? "rgba(20,30,60,0.45)" : "rgba(255,255,255,0.5)";
        const text = light ? LIGHT_TEXT : "#fff";
        return (
          <div
            key={chk.label}
            style={{
              width: 236,
              height: 104,
              borderRadius: 30,
              boxSizing: "border-box",
              display: "flex",
              alignItems: "center",
              gap: 16,
              padding: "0 20px",
              opacity: Math.min(1, s * 1.5),
              scale: `${interpolate(s, [0, 1], [0.5, 1])}`,
              translate: `0px ${(1 - s) * 60}px`,
              ...glass(light, 30),
              ...(on || d > 0.5
                ? {
                    border: `3px solid ${d > 0.5 ? GREEN : c.accent}`,
                    boxShadow: `0 0 ${24 + pulse * 30 + allLit * 40}px ${d > 0.5 ? GREEN : c.accent}${d > 0.5 ? "99" : "aa"}, 0 20px 50px rgba(0,0,0,${light ? 0.12 : 0.4})`,
                  }
                : {}),
            }}
          >
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: 18,
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: d > 0.5 ? GREEN : light ? "rgba(20,30,60,0.06)" : "rgba(255,255,255,0.08)",
                scale: `${d > 0.5 ? interpolate(d, [0.5, 0.8, 1], [0.6, 1.15, 1]) : 1}`,
              }}
            >
              {d > 0.5 ? <CheckIcon size={40} /> : <chk.Icon size={36} color={tone} />}
            </div>
            <div
              style={{
                fontFamily: c.fontUi,
                fontWeight: 800,
                fontSize: 38,
                color: d > 0.5 || on ? text : light ? LIGHT_TEXT_SOFT : "rgba(255,255,255,0.6)",
                whiteSpace: "nowrap",
              }}
            >
              {chk.label}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ───────────────────────── counter ─────────────────────────

/** A big glass tile with a number (the broken scenes) and a label pill. */
export function CounterTile({
  x,
  y,
  w,
  h,
  value,
  color,
  label,
  light,
  punch = 1,
  tilt = 0,
  icon,
  numSize = 260,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  value: string;
  color: string;
  label: ReactNode;
  light?: boolean;
  punch?: number;
  tilt?: number;
  icon?: ReactNode;
  numSize?: number;
}) {
  const frame = useCurrentFrame();
  const c = useBrand();
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        ...glass(light, 60),
        background: light
          ? `linear-gradient(160deg, ${color}22, rgba(255,255,255,0.95) 60%)`
          : `linear-gradient(160deg, ${color}55, rgba(255,255,255,0.05) 65%)`,
        boxShadow: `${light ? "0 20px 50px rgba(20,30,60,0.12)" : "0 8px 16px rgba(0,0,0,0.25), 0 32px 80px rgba(0,0,0,0.5)"}, 0 0 70px ${color}55`,
        transform: `perspective(1200px) rotateY(${tilt + Math.sin(frame / 30) * 3}deg) rotateX(3deg)`,
        translate: `0px ${Math.sin(frame / 14) * 8}px`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
      }}
    >
      <div
        style={{
          fontFamily: c.fontUi,
          fontWeight: 800,
          fontSize: numSize,
          lineHeight: 1,
          letterSpacing: "-0.04em",
          fontVariantNumeric: "tabular-nums",
          color,
          scale: `${punch}`,
          textShadow: light ? "none" : `0 0 50px ${color}88`,
        }}
      >
        {value}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          fontFamily: c.fontUi,
          fontWeight: 800,
          fontSize: 40,
          color: light ? LIGHT_TEXT : "#fff",
        }}
      >
        {icon}
        {label}
      </div>
    </div>
  );
}

export { MONO };
