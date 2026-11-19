import type { CSSProperties, ReactNode } from "react";
import { Easing, interpolate } from "remotion";
import { Logo, MONO, useBrand } from "../../video/brand/kit";

// Shared pieces of "Permissions in Claude Code": the permission prompt card,
// the terminal, the settings.json editor card, icons and the motion helpers.
// The picture zone is x 130–900, y 250–1080 (centre 515, 665).

export const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE_BOUNCE = Easing.bezier(0.34, 1.56, 0.64, 1);
export const EASE_IN = Easing.bezier(0.5, 0, 0.75, 0);
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const ZONE = { x: 130, y: 250, w: 770, h: 830, cx: 515, cy: 665 };
export const GREY = "#3a3d44";
export const CARD_BG = "#1c1e23";
export const LIGHT = "#e6e6e8";

// 0 → 1 over `len` frames from `at`.
export function prog(frame: number, at: number, len = 12, easing = EASE_OUT) {
  return interpolate(frame, [at, at + len], [0, 1], { ...clamp, easing });
}

// A card entrance with a 1.02 overshoot.
export function popScale(frame: number, at: number, from = 0.94) {
  return interpolate(frame, [at, at + 9, at + 14], [from, 1.02, 1], { ...clamp, easing: EASE_OUT });
}

// A small icon entrance (bouncy).
export function bounceIn(frame: number, at: number, len = 10) {
  return interpolate(frame, [at, at + len], [0, 1], { ...clamp, easing: EASE_BOUNCE });
}

// A slow pulse 0..1 (for the focus).
export const pulse = (frame: number, period = 36) => (Math.sin((frame / period) * Math.PI * 2) + 1) / 2;

export type Rect = { x: number; y: number; w: number; h: number };
export const rectStyle = (r: Rect): CSSProperties => ({
  position: "absolute",
  left: r.x,
  top: r.y,
  width: r.w,
  height: r.h,
});

export const cardStyle = (w: number): CSSProperties => ({
  background: CARD_BG,
  borderRadius: w * 0.038,
  border: "1px solid rgba(255,255,255,0.12)",
  boxShadow: "0 4px 12px rgba(0,0,0,0.3), 0 24px 64px rgba(0,0,0,0.5)",
  overflow: "hidden",
  boxSizing: "border-box",
});

// A grey skeleton line (text drawn as a bar).
export function Bar({ w, h = 22, color = GREY, style }: { w: number | string; h?: number; color?: string; style?: CSSProperties }) {
  return <div style={{ width: w, height: h, borderRadius: h / 2, background: color, flexShrink: 0, ...style }} />;
}

// The whole picture: a slow push-in and a gentle drift (calm, never frozen).
export function Stage({ frame, duration, children }: { frame: number; duration: number; children: ReactNode }) {
  const push = interpolate(frame, [0, duration], [1, 1.025], clamp);
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        scale: `${push}`,
        transformOrigin: `${ZONE.cx}px ${ZONE.cy}px`,
        translate: `0px ${Math.sin(frame / 40) * 5}px`,
      }}
    >
      {children}
    </div>
  );
}

// ── Icons ────────────────────────────────────────────────────────────────
export function Check({ size, color, stroke = 3.6 }: { size: number; color: string; stroke?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M4 12.5l5 5L20 6.5" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Padlock({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke={color} strokeWidth={2.8} strokeLinecap="round" />
      <rect x={4.5} y={10.5} width={15} height={11} rx={2.5} fill={color} />
    </svg>
  );
}

export function FileIcon({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M6 2.5h8l5 5V20a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 20V4A1.5 1.5 0 0 1 6.5 2.5z" fill={color} />
      <path d="M14 2.5V7.5h5" fill="none" stroke="rgba(0,0,0,0.35)" strokeWidth={1.6} />
    </svg>
  );
}

export function PromptIcon({ size, color }: { size: number; color: string }) {
  // a terminal chevron and underscore
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M5 7l5 5-5 5" fill="none" stroke={color} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12.5 17.5H19" stroke={color} strokeWidth={2.8} strokeLinecap="round" />
    </svg>
  );
}

export function Bolt({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M13.5 2L5 13.5h6L10 22l9-12h-6.2z" fill={color} />
    </svg>
  );
}

export function NoSign({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
      <circle cx={50} cy={50} r={42} fill="none" stroke={color} strokeWidth={11} />
      <path d="M21 21L79 79" stroke={color} strokeWidth={11} strokeLinecap="round" />
    </svg>
  );
}

export function Cursor({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.6))" }}>
      <path d="M5 3l14 8.2-6.2 1.4L9.6 19z" fill="#fff" stroke="#111" strokeWidth={1.2} strokeLinejoin="round" />
    </svg>
  );
}

// A round badge with an icon inside.
export function Badge({ size, bg, children, style }: { size: number; bg: string; children: ReactNode; style?: CSSProperties }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        background: bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ── The permission prompt ────────────────────────────────────────────────
// One row: an icon, the command (the ONE real word) and the "Allow" button.
export const PROMPT_H = 180;

export function PromptCard({
  rect,
  cmd,
  kind = "bash",
  focus = 1,
  press = 0,
  veil = 0,
  style,
}: {
  rect: { x: number; y: number; w: number };
  cmd: string;
  kind?: "bash" | "file";
  focus?: number; // 0..1 – orange focus on the button + icon
  press?: number; // 0..1 – the Allow button pressed down
  veil?: number; // 0..1 – dims the content while the card stays opaque
  style?: CSSProperties;
}) {
  const c = useBrand();
  const hot = focus > 0.5;
  return (
    <div
      style={{
        ...rectStyle({ ...rect, h: PROMPT_H }),
        ...cardStyle(rect.w),
        border: `${hot ? 3 : 1}px solid ${hot ? `rgba(255,112,36,${0.35 + focus * 0.4})` : "rgba(255,255,255,0.12)"}`,
        display: "flex",
        alignItems: "center",
        gap: 26,
        padding: "0 34px",
        ...style,
      }}
    >
      <Badge size={96} bg={hot ? "rgba(255,112,36,0.16)" : "rgba(255,255,255,0.06)"}>
        {kind === "bash" ? (
          <PromptIcon size={58} color={hot ? c.accent : c.textSoft} />
        ) : (
          <FileIcon size={54} color={hot ? c.accent : c.textSoft} />
        )}
      </Badge>
      <div
        style={{
          flex: 1,
          fontFamily: MONO,
          fontWeight: 700,
          fontSize: 64,
          color: c.text,
          whiteSpace: "nowrap",
        }}
      >
        {cmd}
        <span style={{ color: c.textSoft }}>?</span>
      </div>
      {veil > 0 ? (
        <div style={{ position: "absolute", inset: 0, background: CARD_BG, opacity: veil, zIndex: 2 }} />
      ) : null}
      <div
        style={{
          width: 200,
          height: 88,
          borderRadius: 44,
          background: hot ? c.accent : "#2c2f36",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: c.fontStrong,
          fontSize: 44 * c.widthFactor,
          color: hot ? c.bg : c.textSoft,
          scale: `${1 - press * 0.08}`,
          filter: press > 0.3 ? "brightness(1.25)" : undefined,
          flexShrink: 0,
          paddingTop: 4,
          boxSizing: "border-box",
        }}
      >
        Allow
      </div>
    </div>
  );
}
// Where the Allow button's centre is inside a PromptCard of width w.
export const allowCentre = (rect: { x: number; y: number; w: number }) => ({
  x: rect.x + rect.w - 34 - 100,
  y: rect.y + PROMPT_H / 2,
});

// ── The terminal ─────────────────────────────────────────────────────────
export const TITLE_H = 64;
export function Terminal({ rect, children, style }: { rect: Rect; children?: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ ...rectStyle(rect), ...cardStyle(rect.w), ...style }}>
      <div
        style={{
          height: TITLE_H,
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "0 28px",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          background: "rgba(255,255,255,0.03)",
        }}
      >
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ width: 18, height: 18, borderRadius: 9, background: "#4a4d55" }} />
        ))}
        <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
          <Bar w={180} h={16} color="#34373e" />
        </div>
        <Logo id="claude" size={38} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: TITLE_H, bottom: 0, overflow: "hidden" }}>{children}</div>
    </div>
  );
}

// ── The settings.json editor card ───────────────────────────────────────
export const EDITOR: Rect = { x: 130, y: 300, w: 770, h: 700 };
export const EDITOR_TITLE_H = 160;

export function EditorCard({ rect = EDITOR, titleHot = 0, children }: { rect?: Rect; titleHot?: number; children?: ReactNode }) {
  const c = useBrand();
  return (
    <div style={{ ...rectStyle(rect), ...cardStyle(rect.w) }}>
      <div
        style={{
          height: EDITOR_TITLE_H,
          display: "flex",
          alignItems: "center",
          gap: 28,
          padding: "0 40px",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          background: "rgba(255,255,255,0.03)",
        }}
      >
        <FileIcon size={84} color={titleHot > 0.5 ? c.accent : c.textSoft} />
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 38, color: c.textSoft }}>.claude/</div>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 60, color: titleHot > 0.5 ? c.accent : c.text }}>
            settings.json
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: EDITOR_TITLE_H, bottom: 0 }}>{children}</div>
    </div>
  );
}

// Typed part of `text` from frame `from`.
export function typed(text: string, frame: number, from: number, perChar = 1.1) {
  const n = Math.max(0, Math.min(text.length, Math.floor((frame - from) / perChar)));
  return text.slice(0, n);
}
