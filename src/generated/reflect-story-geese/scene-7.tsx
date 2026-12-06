import { useCurrentFrame } from "remotion";
import { ease, Eyebrow, Moment, onWord, R, SANS } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "'Robert Zajonc · 1968'; a 3×3 grid of strange symbols; one keeps flashing while 'seen ×N' counts up; on 'liked' five hearts fill one by one: 'seen more, *liked more*'.";

const GLYPHS = [
  "M-30 20 L0 -30 L30 20 M-15 0 L15 0",
  "M-30 -20 C0 -40 0 40 30 20 M-30 20 L30 -20",
  "M0 -30 L0 30 M-30 0 C-10 -20 10 20 30 0",
  "M-30 -30 L30 30 M-30 30 L0 0 M10 -30 L30 -10",
  "M-25 -25 L25 -25 L-25 25 L25 25",
  "M-30 0 A30 30 0 1 1 30 0 M0 0 L0 30",
  "M-30 30 L-30 -30 L30 30 L30 -30",
  "M-20 -30 L20 -30 M0 -30 L0 30 M-30 10 L30 10",
  "M-30 -10 C-30 -40 30 -40 30 -10 L-30 30 L30 30",
];

export default function Scene7(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const early = ease(frame, 6, 30);
  const grid = ease(frame, onWord(p, "symbols", 60) - 6, 20);
  const often = onWord(p, "often", 120);
  const seen = Math.max(0, Math.min(25, Math.floor((frame - often + 10) / 2.4)));
  const liked = onWord(p, "liked", often + 30);
  const flash = frame > often - 10 ? 0.5 + 0.5 * Math.sin((frame - often) / 2) : 0;
  return (
    <Moment p={p} phrase="seen more, *liked more*" on="liked" size={100} y={1220}>
      <div style={{ position: "absolute", left: 130, top: 270, width: 770, display: "flex", justifyContent: "center" }}>
        <Eyebrow text="Robert Zajonc · 1968" at={onWord(p, "robert", 40)} />
      </div>
      <svg width={1080} height={1100} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {GLYPHS.map((d, i) => {
          const cx = 355 + (i % 3) * 160;
          const cy = 470 + Math.floor(i / 3) * 160;
          const t = Math.max(0.35 * Math.max(0, Math.min(1, early * 9 - i)), Math.min(1, grid * 9 - i));
          const star = i === 4;
          return (
            <g key={i} opacity={t * (star ? 0.6 + 0.4 * flash : 0.45)} transform={`translate(${cx} ${cy}) scale(${star ? 1 + flash * 0.25 : 1})`}>
              <rect x={-60} y={-60} width={120} height={120} rx={14} fill="none" stroke={R.goldSoft} strokeWidth={2} opacity={star ? 1 : 0.4} />
              <path d={d} fill="none" stroke={star ? R.gold : R.goldSoft} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          );
        })}
      </svg>
      <div style={{ position: "absolute", left: 130, top: 940, width: 770, textAlign: "center", fontFamily: SANS, fontSize: 34, letterSpacing: 5, color: R.goldSoft, opacity: seen > 0 ? 1 : 0 }}>
        seen ×{seen}
      </div>
      <div style={{ position: "absolute", left: 130, top: 1010, width: 770, display: "flex", justifyContent: "center", gap: 22 }}>
        {[0, 1, 2, 3, 4].map((i) => {
          const f = ease(frame, liked - 10 + i * 5, 8);
          return (
            <svg key={i} width={54} height={50} viewBox="-26 -24 52 48" style={{ opacity: seen > 0 ? 1 : 0 }}>
              <path d="M0 22 C-22 8 -26 -4 -22 -12 C-18 -22 -4 -22 0 -10 C4 -22 18 -22 22 -12 C26 -4 22 8 0 22 Z" fill={R.gold} fillOpacity={f} stroke={R.gold} strokeWidth={2.5} />
            </svg>
          );
        })}
      </div>
    </Moment>
  );
}
