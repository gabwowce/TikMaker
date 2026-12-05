import { useCurrentFrame } from "remotion";
import { ease, TarotCard } from "../../video/brand/reflect";

// The pattern: three cards in a row. `flip` 0–1 turns them over one after the
// other – and all three are the same card.
export const PATTERN_CARD = "the-devil";

export function ThreeCards({ flip = 0, y = 820, width = 220, dim = 0 }: { flip?: number; y?: number; width?: number; dim?: number }) {
  const frame = useCurrentFrame();
  const gap = 40;
  const total = width * 3 + gap * 2;
  return (
    <div style={{ position: "absolute", left: 515 - total / 2, top: y, display: "flex", gap, opacity: 1 - dim }}>
      {[0, 1, 2].map((i) => {
        const f = Math.min(1, Math.max(0, flip * 3 - i));
        const bob = Math.sin(frame / 16 + i * 1.3) * 6;
        const t = ease(frame, i * 3, 16);
        return (
          <div key={i} style={{ transform: `translateY(${bob + (1 - t) * 80}px) rotate(${(i - 1) * 3}deg)`, opacity: t }}>
            <TarotCard id={PATTERN_CARD} width={width} flip={f} glow={0.15 + f * 0.35} />
          </div>
        );
      })}
    </div>
  );
}
