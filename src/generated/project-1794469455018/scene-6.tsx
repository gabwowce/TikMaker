import { z } from "zod";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { field, useBrand, wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import {
  Backdrop,
  BookIcon,
  Camera,
  CheckIcon,
  Dock,
  GREEN,
  LI_PAGE,
  PageMotif,
  RED,
  RankCard,
  SCENE_COLORS,
  SparkIcon,
  Swap,
  XIcon,
  ZONE,
  cardMotion,
  clampAll,
  glass,
  usePop,
} from "./shared";

export const description =
  "The 'Jobs on the Rise 2026' card flips #3 to 'Data annotator / AI trainer'; an expert-example card feeds into an AI model, whose two answers get a red X and a green check";

export const schema = z.object({
  job: z.string().default("Data annotator / AI trainer"),
  example: z.string().default("Expert example"),
  model: z.string().default("AI model"),
  flipOn: z.string().default("three"),
  teachOn: z.string().default("teach"),
  wrongOn: z.string().default("check"),
  rightOn: z.string().default("answers"),
});
type Params = z.infer<typeof schema>;

export default function Scene6({ words, durationInFrames, params }: CodeSceneProps<Params>) {
  const frame = useCurrentFrame();
  const c = useBrand();
  const color = SCENE_COLORS.teal;
  const flipAt = wordFrame(words, params.flipOn, 50);
  const teachAt = wordFrame(words, params.teachOn, 89);
  const wrongAt = wordFrame(words, params.wrongOn, 142);
  const rightAt = wordFrame(words, params.rightOn, 153);
  const swapAt = teachAt - 12;
  const w = ZONE.width;

  // the example card: waits above the model, then dives into it
  const feed = interpolate(frame, [teachAt + 4, teachAt + 22], [0, 1], { ...clampAll, easing: (t) => t * t });
  const absorbed = interpolate(frame, [teachAt + 18, teachAt + 30], [0, 1], clampAll);
  const xPop = usePop(wrongAt);
  const vPop = usePop(rightAt);

  const answer = (mark: "x" | "v", at: number, pop: { scale: number; opacity: number }, bars: number[]) => {
    const on = frame >= at;
    const tint = mark === "x" ? RED : GREEN;
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 26,
          padding: "0 28px",
          height: 128,
          borderRadius: 30,
          background: on ? `${tint}22` : "rgba(255,255,255,0.05)",
          border: `2px solid ${on ? tint : "rgba(255,255,255,0.1)"}`,
        }}
      >
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
          {bars.map((b, i) => (
            <div key={i} style={{ width: `${b}%`, height: 22, borderRadius: 11, background: "rgba(255,255,255,0.22)" }} />
          ))}
        </div>
        <div
          style={{
            width: 88,
            height: 88,
            borderRadius: 44,
            background: on ? tint : "rgba(255,255,255,0.06)",
            boxShadow: on ? `0 0 40px ${tint}` : "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: on ? pop.opacity : 1,
            transform: `scale(${on ? pop.scale : 1})`,
          }}
        >
          {on ? mark === "x" ? <XIcon size={54} color="#fff" /> : <CheckIcon size={58} color="#fff" /> : null}
        </div>
      </div>
    );
  };

  return (
    <AbsoluteFill>
      <Backdrop color={color} y={640} fromY={680} />
      <PageMotif src={LI_PAGE} opacity={0.12} />
      <Camera duration={durationInFrames} punchAt={[flipAt, rightAt]}>
        <Swap to={swapAt}>
          <RankCard rank={3} job={params.job} flipAt={flipAt} color={color} />
        </Swap>
        <Swap from={swapAt + 2}>
          {/* the AI model with its two answers */}
          <div style={{ position: "absolute", left: ZONE.left, top: 520, width: w, ...cardMotion(frame, -30, 3) }}>
            <div
              style={{
                ...glass(w, false, color),
                padding: "30px 36px 36px",
                boxSizing: "border-box",
                boxShadow: `0 8px 16px rgba(0,0,0,0.25), 0 32px 80px rgba(0,0,0,0.5), 0 0 ${90 + 80 * absorbed * (1 - absorbed) * 4}px ${color}66`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 24 }}>
                <SparkIcon size={58} color={color} />
                <span style={{ fontFamily: c.fontUi, fontWeight: 800, fontSize: 54, color: "#fff" }}>{params.model}</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {answer("x", wrongAt, xPop, [86, 58])}
                {answer("v", rightAt, vPop, [74, 48])}
              </div>
            </div>
          </div>
          {/* the expert's example, diving in */}
          {absorbed < 1 ? (
            <div
              style={{
                position: "absolute",
                left: ZONE.center - 250,
                top: interpolate(feed, [0, 1], [300, 560]) + (feed === 0 ? Math.sin(frame / 12) * 8 : 0),
                width: 500,
                height: 150,
                ...glass(500, false, SCENE_COLORS.amber),
                background: "rgba(245,158,11,0.9)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 20,
                opacity: 1 - absorbed,
                transform: `perspective(1000px) scale(${1 - feed * 0.45}) rotateX(${feed * 30}deg)`,
              }}
            >
              <BookIcon size={64} color="#fff" />
              <span style={{ fontFamily: c.fontUi, fontWeight: 800, fontSize: 50, color: "#fff" }}>{params.example}</span>
            </div>
          ) : null}
        </Swap>
        <Dock active="trainer" activeAt={2} color={color} />
      </Camera>
    </AbsoluteFill>
  );
}
