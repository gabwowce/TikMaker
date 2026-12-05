import { createContext, useContext, useEffect, useState, type CSSProperties, type ReactNode } from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  OffthreadVideo,
  continueRender,
  delayRender,
  interpolate,
  random,
  useCurrentFrame,
} from "remotion";
import cards from "../../../knowledge/workspaces/reflect/cards.json";
import { assetUrl } from "../../utils/assetUrl";
import { ensureFontsLoaded } from "../typography/fonts";
import type { CodeSceneProps } from "../code/types";
import { wordFrame } from "./kit";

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

// ---- one clock for the whole video ----
// What runs on across scenes – the backdrop, the glow, the dust, a floating
// card – runs on the VIDEO's frame (the scene's startFrame + its own frame),
// so at a cut it simply continues: the cut is not seen.
const VideoStart = createContext(0);
export function useVideoFrame() {
  return useContext(VideoStart) + useCurrentFrame();
}

// 0 → 1 slowly at both ends (sine in-out) – for light changing over the whole
// frame, where an ease-out would read as a flash.
export function glide(frame: number, start: number, length: number) {
  return interpolate(frame, [start, start + length], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
}

// ---- background ----
// The scene's first layer. "night": midnight with one warm candle glow;
// "cream": the app's ivory with a faint lavender-gold wash. The glow breathes
// and drifts a little, so nothing is ever frozen. Grain + vignette on top.
export function Backdrop({ cream = 0 }: { cream?: number }) {
  const frame = useVideoFrame();
  const breathe = 0.5 + 0.5 * Math.sin(frame / 38);
  // one candle for the whole video: always near the frame's centre, drifting
  const x = 515 + Math.sin(frame / 97) * 60;
  const y = 760 + Math.cos(frame / 113) * 70;
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{ background: `linear-gradient(180deg, ${R.night} 0%, ${R.midnight} 55%, ${R.plum} 100%)` }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${x}px ${y}px, ${R.gold} 0%, transparent 46%)`,
          opacity: 0.16 + breathe * 0.1,
        }}
      />
      <AbsoluteFill
        style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 45%, rgba(4,5,14,0.75) 100%)" }}
      />
      {cream > 0 ? (
        <AbsoluteFill style={{ opacity: cream }}>
          <AbsoluteFill
            style={{ background: `linear-gradient(160deg, #EFE8F3 0%, ${R.cream} 45%, #F1E5CF 100%)` }}
          />
          <AbsoluteFill
            style={{
              background: `radial-gradient(circle at ${x}px ${y}px, ${R.gold} 0%, transparent 52%)`,
              opacity: 0.18 + breathe * 0.08,
            }}
          />
          <AbsoluteFill
            style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(120,100,70,0.16) 100%)" }}
          />
        </AbsoluteFill>
      ) : null}
      <Grain opacity={0.07 - cream * 0.02} />
    </AbsoluteFill>
  );
}

// Film grain: a fixed noise tile that shifts every frame.
function Grain({ opacity }: { opacity: number }) {
  const frame = useVideoFrame();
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
  const frame = useVideoFrame();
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
  const frame = useVideoFrame();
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

// The camera breathes very slowly on the video's clock – alive, and the same
// at both sides of a cut.
export function Breathe({ children }: { children: ReactNode }) {
  const frame = useVideoFrame();
  const s = 1.02 + Math.sin(frame / 120) * 0.015;
  const y = Math.sin(frame / 150) * 8;
  return (
    <AbsoluteFill style={{ transform: `translateY(${y}px) scale(${s})`, transformOrigin: "50% 42%" }}>
      {children}
    </AbsoluteFill>
  );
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
  const frame = useVideoFrame();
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

// The frame of every Reflect scene: the video's backdrop and dust (on the
// video's clock, identical in every scene), the camera's breath, and the
// scene's own things. Scenes are joined with the "blend" transition: the next
// scene fills in over this one, which stays as it is – so nothing blinks out
// and the video reads as one shot. Things come in softly (`enter`); they do
// not fade at the end (`leave`, only for the last scene of a video if you
// want it to end on the background). `tone="cream"`: the ivory light – the
// blend brings it in and takes it out (`lightIn`/`lightOut` only for a cream
// scene that starts or ends the video). `stay`: what continues in the next
// scene in the same place (drawn at once when `keepIn`).
export function ReflectScene({
  durationInFrames,
  startFrame = 0,
  tone = "night",
  enter = true,
  leave = false,
  lightIn = false,
  lightOut = false,
  behind,
  stay,
  keepIn = false,
  keepOut = true,
  children,
}: {
  durationInFrames: number;
  startFrame?: number;
  tone?: "night" | "cream";
  enter?: boolean;
  leave?: boolean;
  // cream: false = the ivory light is already there at the start / stays at
  // the end (the scene next to it is cream too)
  lightIn?: boolean;
  lightOut?: boolean;
  // what stays across the cut (drawn, never faded): the same card or row in
  // the same place in the scene before / after
  stay?: ReactNode;
  // the `stay` things are already there at the start (keepIn) / remain at the
  // end (keepOut) – otherwise they come and go with the rest
  keepIn?: boolean;
  keepOut?: boolean;
  glowY?: number; // (kept for old scenes; the glow is one for the video now)
  glowX?: number;
  dust?: boolean;
  behind?: ReactNode; // the motif, under the breath
  children: ReactNode;
}) {
  useReflectFonts();
  const frame = useCurrentFrame();
  const inT = enter ? ease(frame, 0, 14) : 1;
  const outT = leave ? 1 - ease(frame, durationInFrames - 12, 12) : 1;
  const shown = Math.min(inT, outT);
  const cream =
    tone === "cream"
      ? Math.min(lightIn ? glide(frame, 0, 24) : 1, lightOut ? 1 - glide(frame, durationInFrames - 22, 22) : 1)
      : 0;
  return (
    <VideoStart.Provider value={startFrame}>
      <AbsoluteFill>
        <Backdrop cream={cream} />
        <AbsoluteFill style={{ opacity: shown }}>{behind}</AbsoluteFill>
        <Dust color={R.goldSoft} opacity={0.7 - cream * 0.3} />
        <Breathe>
          {stay ? (
            <AbsoluteFill style={{ opacity: Math.min(keepIn ? 1 : inT, keepOut ? 1 : outT) }}>{stay}</AbsoluteFill>
          ) : null}
          <AbsoluteFill style={{ opacity: shown, filter: shown < 1 ? `blur(${(1 - shown) * 6}px)` : undefined }}>
            {children}
          </AbsoluteFill>
        </Breathe>
      </AbsoluteFill>
    </VideoStart.Provider>
  );
}

// A text beat – the backbone of a text-led Reflect video: an optional
// eyebrow, then 1–3 serif lines, each starting when the one before has
// landed, centred in the picture zone. `ghost` – a card id (or "back") as the
// faint motif behind. Lines may mark one *key phrase* each.
export type BeatLine = { text: string; size?: number; rule?: boolean; at?: number };
export function Beat({
  durationInFrames,
  startFrame,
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
  startFrame?: number;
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
    const item = { ...line, at: line.at ?? at };
    at = item.at + words * gap + 10;
    return item;
  });
  return (
    <ReflectScene
      durationInFrames={durationInFrames}
      startFrame={startFrame}
      tone={tone}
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

// A real user's words (the creator has their consent): the quote in italic
// serif between gold marks, the name and age under it – social proof at the
// end of a video. Never invent a quote.
export function QuoteCard({
  quote,
  name,
  at = 0,
  width = 770,
}: {
  quote: string;
  name: string;
  at?: number;
  width?: number;
}) {
  const frame = useCurrentFrame();
  const t = ease(frame, at, 22);
  const t2 = ease(frame, at + 18, 20);
  return (
    <div
      style={{
        width,
        boxSizing: "border-box",
        padding: "56px 60px 50px",
        borderRadius: 36,
        background: "linear-gradient(180deg, rgba(246,241,231,0.08), rgba(246,241,231,0.03))",
        border: `1.5px solid ${R.gold}40`,
        boxShadow: `0 30px 80px rgba(0,0,0,0.45), 0 0 80px ${R.gold}18`,
        opacity: t,
        transform: `translateY(${(1 - t) * 30}px)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 28,
      }}
    >
      <div style={{ fontFamily: SERIF, fontSize: 130, lineHeight: 0.5, height: 50, color: R.gold, opacity: 0.8 }}>“</div>
      <div
        style={{
          fontFamily: SERIF,
          fontStyle: "italic",
          fontSize: 62,
          lineHeight: 1.18,
          color: R.text,
          textAlign: "center",
          textWrap: "balance",
        }}
      >
        {quote}
      </div>
      <div
        style={{
          fontFamily: SANS,
          fontSize: 24,
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          color: R.gold,
          opacity: t2,
        }}
      >
        {name}
      </div>
    </div>
  );
}

// A journal page (cream paper, faint rules) on which a line writes itself
// letter by letter in italic serif – an exercise for the viewer to try.
export function Journal({
  text,
  from = 0,
  at = 0,
  speed = 1.6, // letters per frame
  width = 700,
  prompt,
}: {
  text: string;
  from?: number; // letters already written when the scene starts
  at?: number;
  speed?: number; // letters per frame
  width?: number;
  prompt?: string; // a small printed line above the writing
}) {
  const frame = useCurrentFrame();
  const vframe = useVideoFrame();
  const t = from > 0 ? 1 : ease(frame, 0, 18);
  const shown = from + Math.max(0, Math.floor((frame - at) * speed));
  const typed = text.slice(0, shown);
  const height = width * 0.9;
  return (
    <div
      style={{
        width,
        height,
        boxSizing: "border-box",
        padding: "70px 64px",
        borderRadius: 18,
        backgroundColor: "#F7F1E4",
        boxShadow: "0 12px 30px rgba(0,0,0,0.35), 0 50px 100px rgba(0,0,0,0.5)",
        transform: `rotate(${-2 + Math.sin(vframe / 60) * 0.5}deg) translateY(${(1 - t) * 40}px)`,
        opacity: t,
        backgroundImage: `repeating-linear-gradient(180deg, transparent 0 77px, rgba(108,106,126,0.18) 77px 79px), linear-gradient(170deg, #FBF7EE 0%, ${R.creamDeep} 100%)`,
        backgroundPosition: "0 52px, 0 0",
        position: "relative",
      }}
    >
      {prompt ? (
        <div
          style={{
            fontFamily: SANS,
            fontSize: 22,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "#A8772E",
            marginBottom: 26,
          }}
        >
          {prompt}
        </div>
      ) : null}
      <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 58, lineHeight: "78px", color: R.ink, whiteSpace: "pre-wrap" }}>
        {typed}
        {shown < text.length && frame >= at ? (
          <span style={{ opacity: 0.5 + 0.5 * Math.sin(frame / 3) }}>|</span>
        ) : null}
      </div>
    </div>
  );
}

// The creator's own face, when they add a recording (field.recording – a
// selfie-camera clip saying the hook): it fills the frame under a soft
// midnight veil, so the video's look holds and a line can sit over it. Until
// then the scene draws `fallback` – never an empty box in a finished video.
export function FaceSlot({ src, fallback }: { src?: string; fallback: ReactNode }) {
  if (!src) return <>{fallback}</>;
  return (
    <AbsoluteFill>
      <OffthreadVideo src={assetUrl(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, ${R.night}CC 0%, ${R.night}33 35%, ${R.night}22 60%, ${R.night}AA 100%)`,
        }}
      />
    </AbsoluteFill>
  );
}

// ---- voiced scenes ----
// The frame (from the scene's start) a word is said on, minus a few frames so
// the picture lands with the word, not after it. `fallback` when the word is
// not in the line.
export function onWord(p: CodeSceneProps, word: string, fallback = 0, early = 4) {
  return Math.max(0, wordFrame(p.words, word, fallback + early) - early);
}

// A voiced Reflect moment: the voice says the line, the screen shows only its
// KEY PHRASE (≤ 5 words, one *italic gold* part), appearing on the word `on`.
// `numeral` / `eyebrow` above it; anything else (a card, a picture) as
// children, positioned by the scene. `y` – where the phrase sits.
export function Moment({
  p,
  phrase,
  on,
  at,
  size = 100,
  y = 700,
  numeral,
  eyebrow,
  tone = "night",
  ghost,
  enter,
  leave,
  lightIn,
  lightOut,
  stay,
  keepIn,
  keepOut,
  children,
}: {
  p: CodeSceneProps<any>;
  phrase?: string;
  on?: string; // the spoken word the phrase appears on (default: at once)
  at?: number; // or an exact frame
  size?: number;
  y?: number;
  numeral?: string;
  eyebrow?: string;
  tone?: "night" | "cream";
  ghost?: string;
  enter?: boolean;
  leave?: boolean;
  lightIn?: boolean;
  lightOut?: boolean;
  stay?: ReactNode; // what stays across the cut (see ReflectScene)
  keepIn?: boolean;
  keepOut?: boolean;
  children?: ReactNode;
}) {
  const start = at ?? (on ? onWord(p, on, 6) : 6);
  return (
    <ReflectScene
      durationInFrames={p.durationInFrames}
      startFrame={p.startFrame}
      tone={tone}
      enter={enter}
      leave={leave}
      lightIn={lightIn}
      lightOut={lightOut}
      stay={stay}
      keepIn={keepIn}
      keepOut={keepOut}
      behind={ghost ? <GhostCard id={ghost === "back" ? undefined : ghost} y={820} opacity={0.055} /> : undefined}
    >
      {children}
      {phrase || numeral || eyebrow ? (
        <div
          style={{
            position: "absolute",
            left: 130,
            width: 770,
            top: y,
            transform: "translateY(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 30,
          }}
        >
          {numeral ? <Numeral text={numeral} at={Math.min(start, 4)} tone={tone} /> : null}
          {eyebrow ? <Eyebrow text={eyebrow} at={Math.min(start, 4)} tone={tone} /> : null}
          {phrase ? <Line text={phrase} at={start} gap={3} size={size} tone={tone} width={770} /> : null}
        </div>
      ) : null}
    </ReflectScene>
  );
}

// A pool of candle light on one part of a card (x, y – fractions of the
// card), the rest of the frame dimmed: "look here". `amount` 0–1 fades it.
// `card` – the card's box on the frame.
export function Spot({
  card,
  x,
  y,
  radius = 230,
  amount = 1,
}: {
  card: { left: number; top: number; width: number };
  x: number;
  y: number;
  radius?: number;
  amount?: number;
}) {
  const frame = useVideoFrame();
  const cx = card.left + card.width * x;
  const cy = card.top + card.width * 1.714 * y;
  const flicker = 0.9 + 0.1 * Math.sin(frame / 7) * Math.sin(frame / 11);
  return (
    <>
      <div
        style={{
          position: "absolute",
          inset: -200,
          background: `radial-gradient(circle at ${cx + 200}px ${cy + 200}px, transparent ${radius * 0.55}px, ${R.night}D9 ${radius * 1.5}px)`,
          opacity: amount,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: cx - radius,
          top: cy - radius,
          width: radius * 2,
          height: radius * 2,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${R.goldSoft}50 0%, transparent 65%)`,
          mixBlendMode: "screen",
          opacity: amount * flicker,
        }}
      />
    </>
  );
}
