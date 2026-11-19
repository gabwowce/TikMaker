import { z } from "zod";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { field, useBrand, wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import {
  Backdrop,
  BlocksIcon,
  Camera,
  Dock,
  LI_PAGE,
  PageMotif,
  RankCard,
  SCENE_COLORS,
  SparkIcon,
  Swap,
  ZONE,
  clampAll,
  glass,
} from "./shared";

export const description =
  "LinkedIn's 'Jobs on the Rise 2026' card flips #1 to 'AI engineer', then app blocks drop and stack on top of a glowing AI model block";

export const schema = z.object({
  job: z.string().default("AI engineer"),
  model: z.string().default("AI model"),
  apps: z.string().default("App, Agent, Tool"),
  flipOn: z.string().default("one"),
  stackOn: z.string().default("build"),
});
type Params = z.infer<typeof schema>;

export default function Scene4({ words, durationInFrames, params }: CodeSceneProps<Params>) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = useBrand();
  const color = SCENE_COLORS.purple;
  const flipAt = wordFrame(words, params.flipOn, 66);
  const stackAt = wordFrame(words, params.stackOn, 138);
  const swapAt = stackAt - 10;
  const apps = params.apps.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 3);
  const w = ZONE.width;
  const baseLit = interpolate(frame, [stackAt + 6 + apps.length * 7, stackAt + 14 + apps.length * 7], [0, 1], clampAll);

  return (
    <AbsoluteFill>
      <Backdrop color={color} y={620} fromY={640} />
      <PageMotif src={LI_PAGE} opacity={0.13} />
      <Camera duration={durationInFrames} punchAt={[flipAt]}>
        <Swap to={swapAt}>
          <RankCard rank={1} job={params.job} flipAt={flipAt} color={color} />
        </Swap>
        <Swap from={swapAt + 2}>
          {/* the products, dropping onto the model */}
          <div style={{ position: "absolute", left: ZONE.left, width: w, top: 430, display: "flex", justifyContent: "space-between" }}>
            {apps.map((a, i) => {
              const at = stackAt + i * 7;
              const s = spring({ frame: frame - at, fps, config: { damping: 13, stiffness: 190 } });
              const float = Math.sin((frame + i * 20) / 14) * 6 * s;
              return (
                <div
                  key={i}
                  style={{
                    width: 236,
                    height: 236,
                    ...glass(236, false, color),
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 14,
                    opacity: interpolate(frame - at, [0, 3], [0, 1], clampAll),
                    transform: `perspective(1000px) translateY(${(1 - s) * -420 + float}px) rotateZ(${(1 - s) * (i - 1) * 14}deg) rotateX(${(1 - s) * 20}deg)`,
                  }}
                >
                  <BlocksIcon size={78} color="#fff" />
                  <span style={{ fontFamily: c.fontUi, fontWeight: 800, fontSize: 46, color: "#fff" }}>{a}</span>
                </div>
              );
            })}
          </div>
          <div
            style={{
              position: "absolute",
              left: ZONE.left,
              width: w,
              top: 710,
              height: 200,
              borderRadius: 44,
              background: `linear-gradient(135deg, ${color}, #5b3bd6)`,
              boxShadow: `0 20px 50px rgba(0,0,0,0.5), 0 0 ${60 + baseLit * 80}px ${color}${baseLit > 0.5 ? "cc" : "77"}`,
              border: "1.5px solid rgba(255,255,255,0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 24,
              transform: `translateY(${Math.sin(frame / 16) * 4}px)`,
            }}
          >
            <SparkIcon size={84} color="#fff" />
            <span style={{ fontFamily: c.fontUi, fontWeight: 900, fontSize: 76, color: "#fff", letterSpacing: -1.5 }}>{params.model}</span>
          </div>
        </Swap>
        <Dock active="eng" activeAt={2} color={color} />
      </Camera>
    </AbsoluteFill>
  );
}
