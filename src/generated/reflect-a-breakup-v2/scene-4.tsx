import { useCurrentFrame } from "remotion";
import { CardBack, ease, Moment, onWord } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "Numeral II; a path of small card backs receding into the distance, fading one by one; 'the *future* you planned'.";

export default function Scene4(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const fade = onWord(p, "planned", 60);
  return (
    <Moment p={p} numeral="II" phrase="the *future* you planned" on="future" size={108} y={420}>
      {[4, 3, 2, 1, 0].map((i) => {
        // i = 0 nearest; the far ones smaller, higher, fainter – a road ahead
        const t = ease(frame, 4 + i * 4, 18);
        const gone = ease(frame, fade + (4 - i) * 5, 16);
        const w = 240 * Math.pow(0.78, i);
        const x = 515 + (i % 2 ? 95 : -95) * (1 - i / 6);
        const y = 1270 - i * 150;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x - w / 2,
              top: y - w * 1.714,
              opacity: t * (1 - i * 0.12) * (1 - gone * 0.6),
              filter: `blur(${gone * 6 + i * 0.6}px)`,
              transform: `translateY(${gone * -30}px)`,
            }}
          >
            <CardBack width={w} />
          </div>
        );
      })}
    </Moment>
  );
}
