import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  continueRender,
  delayRender,
  interpolate,
  random,
  useCurrentFrame,
} from "remotion";
import cards from "../../../knowledge/workspaces/reflect/cards.json";
import { assetUrl } from "../../utils/assetUrl";
import { ensureFontsLoaded } from "../typography/fonts";

// The Reflect brand kit for code scenes in the "reflect" style
// (.claude/skills/tikmaker-reflect). Everything a Reflect scene draws comes
// from here: the palette of the Reflect app (reflect-next globals.css), its
// serif, the real Rider–Waite cards and the card back the app uses – so every
// video looks like the product it leads to.

// ---- colours (the app's tarot tokens) ----
export const R = {
  night: "#0E1024", // the deepest background
  midnight: "#171B35", // --tarot-midnight
  indigo: "#262B52", // --primary, lifted
  plum: "#2E2340", // the card gradient's lower end
  lavender: "#D9CFE6", // --tarot-lavender
  gold: "#D1A04F", // --tarot-gold – the ONLY accent
  goldSoft: "#E6C994",
  cream: "#F6F1E7", // --background / --tarot-cream
  creamDeep: "#ECE3D2",
  ink: "#1E2238", // text on cream (--foreground)
  inkSoft: "#6C6A7E", // second line on cream (--muted-foreground)
  text: "#F3EDE2", // text on night
  textSoft: "rgba(243,237,226,0.62)",
} as const;

// ---- fonts ----
// Cormorant Garamond (the app's display face): lines, questions, card names.
export const SERIF = '"CormorantGaramond", "Cormorant Garamond", Georgia, serif';
// Small letter-spaced labels only (eyebrows, the wordmark's tagline).
export const SANS = '"Inter", "Segoe UI", -apple-system, "Helvetica Neue", Arial, sans-serif';

// The render waits until the serif is there – a frame in Georgia would be a
// different video. Call once at the top of every Reflect scene.
export function useReflectFonts() {
  const [handle] = useState(() => delayRender("Reflect serif"));
  useEffect(() => {
    ensureFontsLoaded();
    if (typeof document === "undefined" || !document.fonts) {
      continueRender(handle);
      return;
    }
    Promise.all([
      document.fonts.load(`500 80px "CormorantGaramond"`),
      document.fonts.load(`italic 500 80px "CormorantGaramond"`),
    ])
      .catch(() => undefined)
      .then(() => continueRender(handle));
  }, [handle]);
}

// ---- the deck ----
export type ReflectCard = {
  id: string;
  name: string;
  arcana: "major" | "minor";
  suit?: string;
  keywords: string[];
  upright: string;
  reversed: string;
  questions: string[];
  image: string;
};
const deck = cards as ReflectCard[];
// One card of the 78 by its id (knowledge/workspaces/reflect/cards.json):
// "five-of-cups", "the-moon", "the-tower" …
export function getCard(id: string): ReflectCard {
  const card = deck.find((c) => c.id === id);
  if (!card) throw new Error(`No Reflect card "${id}"`);
  return card;
}
export const DECK_IDS = deck.map((c) => c.id);

// ---- motion helpers ----
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const SOFT = Easing.bezier(0.22, 1, 0.36, 1);
// 0 → 1 from `start` over `length` frames, eased softly.
export function ease(frame: number, start: number, length: number) {
  return interpolate(frame, [start, start + length], [0, 1], { ...clamp, easing: SOFT });
}

// ---- background ----
// The scene's first layer. "night": midnight with one warm candle glow;
// "cream": the app's ivory with a faint lavender-gold wash. The glow breathes
// and drifts a little, so nothing is ever frozen. Grain + vignette on top.
export function Backdrop({
  tone = "night",
  glowX = 540,
  glowY = 700,
  glow = R.gold,
}: {
  tone?: "night" | "cream";
  glowX?: number;
  glowY?: number;
  glow?: string;
}) {
  const frame = useCurrentFrame();
  const breathe = 0.5 + 0.5 * Math.sin(frame / 38);
  const x = glowX + Math.sin(frame / 61) * 40;
  const y = glowY + Math.cos(frame / 73) * 30;
  const night = tone === "night";
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          background: night
            ? `linear-gradient(180deg, ${R.night} 0%, ${R.midnight} 55%, ${R.plum} 100%)`
            : `linear-gradient(160deg, #EFE8F3 0%, ${R.cream} 45%, #F1E5CF 100%)`,
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${x}px ${y}px, ${glow}${night ? "" : ""} 0%, transparent ${night ? 46 : 52}%)`,
          opacity: night ? 0.16 + breathe * 0.1 : 0.18 + breathe * 0.08,
        }}
      />
      <AbsoluteFill
        style={{
          background: night
            ? "radial-gradient(ellipse at 50% 45%, transparent 45%, rgba(4,5,14,0.75) 100%)"
            : "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(120,100,70,0.16) 100%)",
        }}
      />
      <Grain opacity={night ? 0.07 : 0.05} />
    </AbsoluteFill>
  );
}

// Film grain: a fixed noise tile that shifts every frame.
function Grain({ opacity }: { opacity: number }) {
  const frame = useCurrentFrame();
  const shift = Math.floor(random(`grain-${frame}`) * 200);
  return (
    <AbsoluteFill
      style={{
        opacity,
        mixBlendMode: "overlay",
        backgroundImage:
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        backgroundPosition: `${shift}px ${shift * 0.7}px`,
      }}
    />
  );
}

// Slow motes of light drifting up, like dust in candlelight.
export function Dust({
  count = 26,
  seed = "dust",
  color = R.goldSoft,
  opacity = 0.7,
}: {
  count?: number;
  seed?: string;
  color?: string;
  opacity?: number;
}) {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: count }, (_, i) => {
        const r = (k: string) => random(`${seed}-${i}-${k}`);
        const size = 2 + r("s") * 5;
        const speed = 0.25 + r("v") * 0.6;
        const x = 60 + r("x") * 960 + Math.sin(frame / (40 + r("w") * 40) + i) * 24;
        const y = 1900 - ((r("y") * 1900 + frame * speed) % 1900);
        const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(frame / (12 + r("t") * 20) + i));
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: size,
              height: size,
              borderRadius: "50%",
              background: color,
              opacity: opacity * twinkle * (0.3 + r("o") * 0.7),
              filter: `blur(${size > 5 ? 1.5 : 0.4}px)`,
              boxShadow: `0 0 ${size * 3}px ${color}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
}

// ---- the card ----
// The Reflect card back, as the app draws it: midnight, three gold frames, a
// crescent moon and a pulsing star.
export function CardBack({ width, style }: { width: number; style?: CSSProperties }) {
  const frame = useCurrentFrame();
  const pulse = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(frame / 12));
  const height = width * 1.714;
  const radius = width * 0.07;
  return (
    <div
      style={{
        width,
        height,
        borderRadius: radius,
        background: `linear-gradient(180deg, #1A1E3C 0%, ${R.plum} 100%)`,
        border: `1.5px solid ${R.gold}55`,
        boxSizing: "border-box",
        padding: width * 0.05,
        position: "relative",
        overflow: "hidden",
        ...style,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          border: `1.5px solid ${R.gold}4D`,
          borderRadius: radius * 0.7,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: "78%",
            height: "86%",
            border: `1px solid ${R.gold}33`,
            borderRadius: radius * 0.4,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg viewBox="0 0 100 140" style={{ width: "78%", height: "78%" }}>
            <path d="M50 28a18 18 0 1 0 16 24.6A13.5 13.5 0 0 1 50 28z" fill={R.gold} fillOpacity={0.5} />
            <g stroke={R.gold} strokeWidth={1} strokeOpacity={pulse}>
              <line x1="50" y1="70" x2="50" y2="118" />
              <line x1="26" y1="94" x2="74" y2="94" />
              <line x1="34" y1="78" x2="66" y2="110" />
              <line x1="66" y1="78" x2="34" y2="110" />
            </g>
            <circle cx="50" cy="94" r="3.5" fill={R.gold} fillOpacity={0.75} />
            {[
              [14, 14],
              [86, 14],
              [14, 126],
              [86, 126],
            ].map(([cx, cy]) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.4" fill={R.gold} fillOpacity={0.55} />
            ))}
          </svg>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(0deg, ${R.night}88 0%, transparent 50%)`,
        }}
      />
    </div>
  );
}

// A real Rider–Waite card (the scan the app shows). `flip` 0 = its back
// towards us, 1 = its face; in between it turns in 3D. `reversed` turns the
// face upside down, as a reversed draw. `glow` 0–1: the gold halo behind it.
export function TarotCard({
  id,
  width,
  flip = 1,
  reversed = false,
  glow = 0.6,
  tilt = 0,
  style,
}: {
  id: string;
  width: number;
  flip?: number;
  reversed?: boolean;
  glow?: number;
  tilt?: number; // degrees, a slight rotateZ
  style?: CSSProperties;
}) {
  const card = getCard(id);
  const height = width * 1.714;
  const radius = width * 0.06;
  const angle = 180 - flip * 180; // 180 = back, 0 = face
  const shadow = `0 10px 24px rgba(0,0,0,0.35), 0 40px 90px rgba(0,0,0,0.5)${
    glow > 0 ? `, 0 0 ${120 * glow}px ${R.gold}${Math.round(glow * 90).toString(16).padStart(2, "0")}` : ""
  }`;
  const face: CSSProperties = {
    position: "absolute",
    inset: 0,
    borderRadius: radius,
    overflow: "hidden",
    backfaceVisibility: "hidden",
    WebkitBackfaceVisibility: "hidden",
    boxShadow: shadow,
  };
  return (
    <div style={{ width, height, perspective: 1600, ...style }}>
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          transform: `rotateZ(${tilt}deg) rotateY(${angle}deg)`,
        }}
      >
        <div style={face}>
          <Img
            src={assetUrl(card.image)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: reversed ? "rotate(180deg)" : undefined,
            }}
          />
          {/* a faint warm sheen so the scan sits in the candlelight */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `linear-gradient(160deg, rgba(255,240,210,0.12) 0%, transparent 40%, rgba(14,16,36,0.18) 100%)`,
            }}
          />
        </div>
        <div style={{ ...face, transform: "rotateY(180deg)" }}>
          <CardBack width={width} style={{ border: "none" }} />
        </div>
      </div>
    </div>
  );
}

// ---- text ----
// One serif line that appears word by word, each word rising out of a soft
// blur. Mark the ONE key word or phrase with *asterisks*: it is set in italic
// gold. `at` – the frame the first word starts; `gap` – frames between words.
// Sentence case, never all caps.
export function Line({
  text,
  at = 0,
  gap = 4,
  size = 92,
  color,
  tone = "night",
  align = "center",
  width = 800,
  weight = 500,
  lineHeight = 1.08,
  style,
}: {
  text: string;
  at?: number;
  gap?: number;
  size?: number;
  color?: string;
  tone?: "night" | "cream";
  align?: "center" | "left";
  width?: number;
  weight?: number;
  lineHeight?: number;
  style?: CSSProperties;
}) {
  const frame = useCurrentFrame();
  const base = color ?? (tone === "night" ? R.text : R.ink);
  const accent = tone === "night" ? R.goldSoft : "#A8772E";
  // split into words, remembering which belong to *the key phrase*
  const words: { w: string; key: boolean }[] = [];
  let key = false;
  for (const raw of text.split(/\s+/).filter(Boolean)) {
    let w = raw;
    const opens = w.startsWith("*");
    if (opens) {
      key = true;
      w = w.slice(1);
    }
    const closes = w.endsWith("*") || w.replace(/[.,!?;:…—]+$/, "").endsWith("*");
    const clean = w.replace(/\*/g, "");
    words.push({ w: clean, key });
    if (closes) key = false;
  }
  return (
    <div
      style={{
        width,
        fontFamily: SERIF,
        fontSize: size,
        fontWeight: weight,
        lineHeight,
        color: base,
        textAlign: align,
        letterSpacing: "-0.01em",
        textWrap: "balance",
        ...style,
      }}
    >
      {words.map(({ w, key: isKey }, i) => {
        const t = ease(frame, at + i * gap, 16);
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              marginRight: "0.24em",
              opacity: t,
              transform: `translateY(${(1 - t) * 18}px)`,
              filter: `blur(${(1 - t) * 8}px)`,
              fontStyle: isKey ? "italic" : "normal",
              color: isKey ? accent : undefined,
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
}

// A small letter-spaced label above a line ("ask yourself", "the card").
export function Eyebrow({
  text,
  at = 0,
  tone = "night",
  style,
}: {
  text: string;
  at?: number;
  tone?: "night" | "cream";
  style?: CSSProperties;
}) {
  const frame = useCurrentFrame();
  const t = ease(frame, at, 18);
  return (
    <div
      style={{
        fontFamily: SANS,
        fontSize: 26,
        fontWeight: 500,
        letterSpacing: "0.34em",
        textTransform: "uppercase",
        color: tone === "night" ? R.gold : "#A8772E",
        opacity: t * 0.95,
        transform: `translateY(${(1 - t) * 10}px)`,
        display: "flex",
        alignItems: "center",
        gap: 18,
        ...style,
      }}
    >
      <span style={{ opacity: 0.7 }}>✧</span>
      {text}
      <span style={{ opacity: 0.7 }}>✧</span>
    </div>
  );
}

// The Reflect wordmark: the name in the serif, the app's eyebrow under it.
export function Wordmark({
  at = 0,
  tone = "night",
  tagline = "Reflect. Ask. Listen.",
  size = 120,
}: {
  at?: number;
  tone?: "night" | "cream";
  tagline?: string;
  size?: number;
}) {
  const frame = useCurrentFrame();
  const t = ease(frame, at, 24);
  const t2 = ease(frame, at + 10, 24);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: size * 0.16 }}>
      <div
        style={{
          fontFamily: SERIF,
          fontSize: size,
          fontWeight: 500,
          letterSpacing: "0.02em",
          color: tone === "night" ? R.text : R.ink,
          opacity: t,
          filter: `blur(${(1 - t) * 10}px)`,
        }}
      >
        Reflect
      </div>
      <div
        style={{
          fontFamily: SANS,
          fontSize: size * 0.2,
          letterSpacing: "0.36em",
          textTransform: "uppercase",
          color: tone === "night" ? R.gold : "#A8772E",
          opacity: t2,
        }}
      >
        {tagline}
      </div>
    </div>
  );
}

// A thin gold rule that draws itself from the centre.
export function Rule({ at = 0, width = 220, style }: { at?: number; width?: number; style?: CSSProperties }) {
  const frame = useCurrentFrame();
  const t = ease(frame, at, 20);
  return (
    <div
      style={{
        width: width * t,
        height: 1.5,
        background: `linear-gradient(90deg, transparent, ${R.gold}, transparent)`,
        ...style,
      }}
    />
  );
}

// The picture zone's centre column: everything Reflect draws sits in
// x 130–900, y 250–1080 (the platforms' UI covers the rest).
export function Zone({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div
      style={{
        position: "absolute",
        left: 130,
        top: 250,
        width: 770,
        height: 830,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// The whole scene gently pushes in, 1.00 → `to`, over its length.
export function PushIn({
  durationInFrames,
  to = 1.04,
  children,
}: {
  durationInFrames: number;
  to?: number;
  children: ReactNode;
}) {
  const frame = useCurrentFrame();
  const s = interpolate(frame, [0, durationInFrames], [1, to], clamp);
  return <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: "50% 40%" }}>{children}</AbsoluteFill>;
}

// A giant faint card behind everything (the style's motif): blurred, tilted,
// 6–12 % visible – depth without competing. `id` – a real card; none – the back.
export function GhostCard({
  id,
  opacity = 0.06,
  x = 515,
  y = 760,
  width = 900,
  tilt = -8,
}: {
  id?: string;
  opacity?: number;
  x?: number;
  y?: number;
  width?: number;
  tilt?: number;
}) {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame / 50) * 10;
  return (
    <div
      style={{
        position: "absolute",
        left: x - width / 2,
        top: y - (width * 1.714) / 2 + drift,
        opacity,
        filter: "blur(20px)",
        transform: `rotate(${tilt + Math.sin(frame / 80) * 1.2}deg)`,
      }}
    >
      {id ? <TarotCard id={id} width={width} glow={0} /> : <CardBack width={width} />}
    </div>
  );
}

// The frame of every Reflect scene: its background, the dust, the slow push-in
// around the content. Put the scene's things inside as children.
export function ReflectScene({
  durationInFrames,
  tone = "night",
  glowX,
  glowY,
  dust = true,
  behind,
  children,
}: {
  durationInFrames: number;
  tone?: "night" | "cream";
  glowX?: number;
  glowY?: number;
  dust?: boolean;
  behind?: ReactNode; // the motif, under the push-in
  children: ReactNode;
}) {
  useReflectFonts();
  return (
    <AbsoluteFill>
      <Backdrop tone={tone} glowX={glowX} glowY={glowY} />
      {behind}
      {dust ? (
        <Dust
          color={tone === "night" ? R.goldSoft : "#C9A25E"}
          opacity={tone === "night" ? 0.7 : 0.45}
        />
      ) : null}
      <PushIn durationInFrames={durationInFrames}>{children}</PushIn>
    </AbsoluteFill>
  );
}

// A text beat – the backbone of a text-led Reflect video: an optional
// eyebrow, then 1–3 serif lines, each starting when the one before has
// landed, centred in the picture zone. `ghost` – a card id (or "back") as the
// faint motif behind. Lines may mark one *key phrase* each.
export type BeatLine = { text: string; size?: number; rule?: boolean };
export function Beat({
  durationInFrames,
  eyebrow,
  numeral,
  lines,
  tone = "night",
  ghost,
  center = 700,
  start = 2,
  gap = 4,
  children,
}: {
  durationInFrames: number;
  eyebrow?: string;
  // a roman numeral over the lines (I, II, III) – a list of questions
  numeral?: string;
  lines: BeatLine[];
  tone?: "night" | "cream";
  ghost?: string;
  center?: number; // the y the block is centred on
  start?: number; // the frame the first line starts (negative: already there at frame 0)
  gap?: number; // frames between words
  children?: ReactNode; // something more under the lines (a card, a wordmark)
}) {
  let at = start + (eyebrow || numeral ? 8 : 0);
  const timed = lines.map((line) => {
    const words = line.text.split(/\s+/).filter(Boolean).length;
    const item = { ...line, at };
    at += words * gap + 10;
    return item;
  });
  return (
    <ReflectScene
      durationInFrames={durationInFrames}
      tone={tone}
      glowY={center}
      behind={ghost ? <GhostCard id={ghost === "back" ? undefined : ghost} y={center + 60} opacity={tone === "night" ? 0.055 : 0.05} /> : undefined}
    >
      <div
        style={{
          position: "absolute",
          left: 130,
          width: 770,
          top: center,
          transform: "translateY(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 34,
        }}
      >
        {eyebrow ? <Eyebrow text={eyebrow} at={start} tone={tone} /> : null}
        {numeral ? <Numeral text={numeral} at={start} tone={tone} /> : null}
        {timed.map((line, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 34 }}>
            {line.rule ? <Rule at={line.at - 6} width={240} /> : null}
            <Line text={line.text} at={line.at} gap={gap} size={line.size ?? 96} tone={tone} width={770} />
          </div>
        ))}
        {children}
      </div>
    </ReflectScene>
  );
}

// A roman numeral in the serif, gold, between two short rules – the number
// of a question in a list.
export function Numeral({ text, at = 0, tone = "night" }: { text: string; at?: number; tone?: "night" | "cream" }) {
  const frame = useCurrentFrame();
  const t = ease(frame, at, 18);
  const color = tone === "night" ? R.gold : "#A8772E";
  const rule = { width: 60 * t, height: 1.5, background: color, opacity: 0.6 };
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 22, opacity: t }}>
      <div style={rule} />
      <div style={{ fontFamily: SERIF, fontSize: 64, fontWeight: 500, color, letterSpacing: "0.08em" }}>{text}</div>
      <div style={rule} />
    </div>
  );
}
