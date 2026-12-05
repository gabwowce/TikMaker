import { useCurrentFrame } from "remotion";
import { CardBack, ease, R, TarotCard, useVideoFrame } from "../../video/brand/reflect";

// This video's card – change it (and the lines) to make the next one.
export const CARD = "five-of-cups";
// Where the card lies in scenes 3–5 (the same place, so the cuts are unseen).
export const BIG = { left: 515 - 260, top: 300, width: 520 };

// A fan of face-down cards. `pulled` 0–1: the middle card lifts out and the
// others fall away.
export function Fan({ pulled = 0, cx = 515, cy = 980, enterAt = 0 }: { pulled?: number; cx?: number; cy?: number; enterAt?: number }) {
  const frame = useCurrentFrame();
  const vf = useVideoFrame();
  const n = 7;
  const width = 270;
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const k = i - (n - 1) / 2;
        const middle = k === 0;
        const sway = Math.sin(vf / 30 + i * 0.6) * 1.4;
        const angle = k * 8 + sway;
        const lift = middle ? -pulled * 300 : pulled * 160;
        const fade = middle ? 1 : 1 - pulled;
        const t = ease(frame, enterAt + i * 2, 18);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: cx - width / 2 + k * 56 * (1 + pulled * 0.6),
              top: cy - (width * 1.714) / 2 + Math.abs(k) * 16 + lift + (1 - t) * 120,
              transform: `rotate(${middle ? angle * (1 - pulled) : angle}deg) scale(${middle ? 1 + pulled * 0.2 : 1})`,
              transformOrigin: "50% 120%",
              opacity: fade * t,
              zIndex: middle ? 10 : 5 - Math.abs(k),
              filter: middle ? `drop-shadow(0 0 ${40 * pulled}px ${R.gold}88)` : undefined,
            }}
          >
            <CardBack width={width} />
          </div>
        );
      })}
    </>
  );
}

// The card at BIG, floating gently; `flip` 0–1 turns it over.
export function BigCard({ flip = 1 }: { flip?: number }) {
  const vf = useVideoFrame();
  return (
    <div style={{ position: "absolute", left: BIG.left, top: BIG.top + Math.sin(vf / 18) * 5 }}>
      <TarotCard id={CARD} width={BIG.width} flip={flip} glow={0.25 + flip * 0.4} />
    </div>
  );
}
