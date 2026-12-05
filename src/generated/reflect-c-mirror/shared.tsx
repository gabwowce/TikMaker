import { interpolate, useCurrentFrame } from "remotion";
import { CardBack, ease, R } from "../../video/brand/reflect";

// This video's card: the one the viewer "pulls". Change it here to make the
// same video for another card.
export const CARD = "five-of-cups";
export const CARD_NAME = "Five of Cups";

// A fan of face-down cards, as the deck lies before a draw. `pulled` 0–1: the
// middle card lifts out and the others fall away.
export function Fan({ pulled = 0, cx = 515, cy = 760, enterAt = 0 }: { pulled?: number; cx?: number; cy?: number; enterAt?: number }) {
  const frame = useCurrentFrame();
  const n = 7;
  const width = 270;
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const k = i - (n - 1) / 2;
        const middle = k === 0;
        const sway = Math.sin(frame / 30 + i * 0.6) * 1.4;
        const angle = k * 8 + sway;
        const lift = middle ? -pulled * 260 : pulled * 160;
        const fade = middle ? 1 : 1 - pulled;
        const t = ease(frame, enterAt + i * 2, 18);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: cx - width / 2 + k * 56 * (1 + pulled * 0.6),
              top: cy - (width * 1.714) / 2 + Math.abs(k) * 16 + lift + (1 - t) * 120,
              transform: `rotate(${middle ? angle * (1 - pulled) : angle}deg) scale(${middle ? 1 + pulled * 0.15 : 1})`,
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

export const fadeIn = (frame: number, at: number, len = 14) =>
  interpolate(frame, [at, at + len], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
