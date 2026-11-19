import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { MONO, useBrand, wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import { Bar, clamp, EASE_OUT, EditorCard, pulse, Stage } from "./shared";

export const description =
  "The .claude/settings.json file opens as a big editor card and its empty \"allow\": [ ] line lights up orange";

export default function Scene4({ words, durationInFrames }: CodeSceneProps) {
  const frame = useCurrentFrame();
  const c = useBrand();

  const allowAt = wordFrame(words, "allow", 28) - 3;
  const lit = interpolate(frame, [allowAt, allowAt + 10], [0, 1], { ...clamp, easing: EASE_OUT });
  const glow = lit * (0.7 + pulse(frame, 30) * 0.3);

  return (
    <AbsoluteFill>
      <Stage frame={frame} duration={durationInFrames}>
        <EditorCard titleHot={1 - lit}>
          <div style={{ position: "absolute", left: 44, right: 44, top: 60, display: "flex", flexDirection: "column", gap: 44 }}>
            <Bar w={240} h={26} style={{ opacity: 1 - lit * 0.5 }} />
            <Bar w={420} h={26} style={{ marginLeft: 50, opacity: 1 - lit * 0.5 }} />
            <div
              style={{
                marginLeft: 30,
                padding: "24px 30px",
                borderRadius: 24,
                background: `rgba(255,112,36,${0.14 * lit})`,
                border: `3px solid rgba(255,112,36,${0.6 * glow})`,
                boxShadow: lit > 0.1 ? `0 0 60px rgba(255,112,36,${0.25 * glow})` : undefined,
                fontFamily: MONO,
                fontWeight: 700,
                fontSize: 64,
                color: lit > 0.5 ? c.accent : c.textSoft,
                whiteSpace: "nowrap",
                scale: `${interpolate(lit, [0, 0.6, 1], [1, 1.04, 1])}`,
                transformOrigin: "left center",
              }}
            >
              "allow": [ ]
            </div>
            <Bar w={360} h={26} style={{ marginLeft: 50, opacity: 1 - lit * 0.5 }} />
            <Bar w={180} h={26} style={{ opacity: 1 - lit * 0.5 }} />
          </div>
        </EditorCard>
      </Stage>
    </AbsoluteFill>
  );
}
