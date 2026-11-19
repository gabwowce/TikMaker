import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { useBrand, wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import { bounceIn, clamp, EASE_OUT, NoSign, PROMPT_H, PromptCard, Stage, ZONE } from "./shared";

export const description =
  "\"npm test?\" permission prompts drop onto each other until the stack fills the screen, then a big orange no-sign stamps over it";

export default function Scene1({ words, durationInFrames }: CodeSceneProps) {
  const frame = useCurrentFrame();
  const c = useBrand();

  // one prompt lands on each beat of the sentence
  const beats = [
    0,
    wordFrame(words, "asked", 19),
    wordFrame(words, "can", 38),
    wordFrame(words, "run", 56),
    wordFrame(words, "npm", 66),
    wordFrame(words, "test", 75),
    wordFrame(words, "again", 84),
  ].map((f, i) => (i === 0 ? 0 : f - 2));
  const never = wordFrame(words, "never", 94) - 2;

  const shown = beats.filter((b) => frame >= b).length;
  const stamp = bounceIn(frame, never, 11);
  const dimAll = interpolate(frame, [never, never + 8], [1, 0.3], clamp);

  const baseY = 880;
  const step = 95;

  return (
    <AbsoluteFill>
      <Stage frame={frame} duration={durationInFrames}>
        {beats.map((b, i) => {
          if (frame < b) return null;
          const land = i === 0 ? 1 : interpolate(frame, [b, b + 10], [0, 1], { ...clamp, easing: EASE_OUT });
          const newest = i === shown - 1;
          const age = shown - 1 - i;
          const y = baseY - i * step;
          return (
            <PromptCard
              key={i}
              rect={{ x: ZONE.x + (i % 2 ? 10 : -6), y: y - (1 - land) * 120, w: ZONE.w }}
              cmd="npm test"
              focus={newest && frame < never ? 1 : 0}
              veil={1 - (newest ? 1 : interpolate(age, [1, 3], [0.2, 0.08], clamp)) * dimAll}
              style={{
                rotate: `${(i % 2 ? 1.6 : -1.4) * (i === 0 ? 0 : 1)}deg`,
                opacity: Math.min(1, land * 2),
                scale: `${interpolate(land, [0, 1], [1.06, 1])}`,
              }}
            />
          );
        })}

        {/* "Never again." – a stamp over the whole stack */}
        {frame >= never ? (
          <div
            style={{
              position: "absolute",
              left: ZONE.cx - 230,
              top: baseY - 3 * step + PROMPT_H / 2 - 230,
              width: 460,
              height: 460,
              scale: `${interpolate(stamp, [0, 1], [1.5, 1])}`,
              opacity: Math.min(1, stamp * 1.5),
              filter: `drop-shadow(0 0 40px ${c.accent}88) drop-shadow(0 20px 40px rgba(0,0,0,0.6))`,
            }}
          >
            <NoSign size={460} color={c.accent} />
          </div>
        ) : null}
      </Stage>
    </AbsoluteFill>
  );
}
