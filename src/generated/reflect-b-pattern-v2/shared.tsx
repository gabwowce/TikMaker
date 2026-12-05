import { ease, R, TarotCard, useVideoFrame } from "../../video/brand/reflect";
import { useCurrentFrame } from "remotion";

// The pattern: three cards in a row – and when they turn, all three are the
// same card. The same row in scenes 1 and 2, so the cut between them is unseen.
export const PATTERN_CARD = "the-devil";
export const ROW = { y: 760, width: 240, gap: 40 };

export function ThreeCards({ flip = 0, enterAt = 0 }: { flip?: number; enterAt?: number }) {
  const frame = useCurrentFrame();
  const vf = useVideoFrame();
  const { y, width, gap } = ROW;
  const total = width * 3 + gap * 2;
  return (
    <div style={{ position: "absolute", left: 515 - total / 2, top: y, display: "flex", gap }}>
      {[0, 1, 2].map((i) => {
        const f = Math.min(1, Math.max(0, flip * 3 - i));
        const bob = Math.sin(vf / 16 + i * 1.3) * 6;
        const t = ease(frame, enterAt + i * 3, 16);
        return (
          <div key={i} style={{ transform: `translateY(${bob + (1 - t) * 80}px) rotate(${(i - 1) * 3}deg)`, opacity: t }}>
            <TarotCard id={PATTERN_CARD} width={width} flip={f} glow={0.15 + f * 0.35} />
          </div>
        );
      })}
    </div>
  );
}

// a line across the zone; mode "wild" jumps, "calm" breathes
export function Pulse({ wild, draw }: { wild: number; draw: number }) {
  const vf = useVideoFrame();
  const pts: string[] = [];
  const n = 120;
  for (let i = 0; i <= n * draw; i++) {
    const x = 150 + (i / n) * 730;
    const spike = Math.sin(i * 0.9 + vf / 5) * Math.sin(i * 0.23 + vf / 9) * 170 * Math.abs(Math.sin(i * 0.31));
    const calm = Math.sin(i * 0.12 + vf / 20) * 26;
    pts.push(`${x},${620 + spike * wild + calm * (1 - wild)}`);
  }
  return (
    <svg width={1080} height={1300} style={{ position: "absolute", left: 0, top: 0 }}>
      <polyline points={pts.join(" ")} fill="none" stroke={R.goldSoft} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" style={{ filter: "drop-shadow(0 0 10px rgba(230,201,148,0.6))" }} />
    </svg>
  );
}

