import type { ReactNode } from "react";
import { z } from "zod";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { field, useBrand, wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import {
  Backdrop,
  BlocksIcon,
  BookIcon,
  Camera,
  INDEED_LOGO,
  Motif,
  PeopleIcon,
  SCENE_COLORS,
  SourcePill,
  Swap,
  Tag,
  ZONE,
  cardMotion,
  clampAll,
  countUp,
  fmt,
  glass,
} from "./shared";

export const description =
  "A glass chart: Indeed's AI job titles grow from a 264 bar (2022) to an 822 bar (early 2026); then the three tags – Builder, People person, Field expert – line up and light up";

export const schema = z.object({
  before: z.number().default(264),
  after: z.number().default(822),
  beforeLabel: z.string().default("2022"),
  afterLabel: z.string().default("early 2026"),
  source: z.string().default("AI job titles on Indeed"),
  firstOn: z.string().default("264"),
  secondOn: z.string().default("822"),
  pickOn: z.string().default("pick"),
});
type Params = z.infer<typeof schema>;

export default function Scene8({ words, durationInFrames, params }: CodeSceneProps<Params>) {
  const frame = useCurrentFrame();
  const c = useBrand();
  const color = SCENE_COLORS.orange;
  const firstAt = wordFrame(words, params.firstOn, 50);
  const secondAt = wordFrame(words, params.secondOn, 121);
  const pickAt = wordFrame(words, params.pickOn, 184);
  const swapAt = pickAt - 10;
  const w = ZONE.width;
  const maxH = 380;
  const max = Math.max(params.before, params.after, 1);

  const bar = (value: number, label: string, at: number, hot: boolean) => {
    const v = countUp(frame, 0, value, at - 4, 22);
    const h = (v / max) * maxH;
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 250 }}>
        <div style={{ height: maxH + 110, display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center" }}>
          <div
            style={{
              fontFamily: c.fontUi,
              fontWeight: 900,
              fontSize: hot ? 110 : 84,
              lineHeight: 1,
              letterSpacing: -3,
              color: hot ? color : "#fff",
              fontVariantNumeric: "tabular-nums",
              marginBottom: 16,
              opacity: interpolate(frame, [at - 4, at], [0.25, 1], clampAll),
              textShadow: hot && frame > at + 18 ? `0 0 40px ${color}aa` : "none",
            }}
          >
            {fmt(v)}
          </div>
          <div
            style={{
              width: 200,
              height: Math.max(10, h),
              borderRadius: "28px 28px 10px 10px",
              background: hot ? `linear-gradient(180deg, ${color}, #c2410c)` : "rgba(255,255,255,0.28)",
              boxShadow: hot ? `0 0 60px ${color}88` : "none",
            }}
          />
        </div>
        <div style={{ fontFamily: c.fontUi, fontWeight: 700, fontSize: 40, color: "rgba(255,255,255,0.7)", marginTop: 18 }}>{label}</div>
      </div>
    );
  };

  const tags: { text: string; color: string; icon: ReactNode }[] = [
    { text: "Builder", color: SCENE_COLORS.purple, icon: <BlocksIcon size={56} color="#fff" /> },
    { text: "People person", color: SCENE_COLORS.blue, icon: <PeopleIcon size={56} color="#fff" /> },
    { text: "Field expert", color: SCENE_COLORS.teal, icon: <BookIcon size={56} color="#fff" /> },
  ];

  return (
    <AbsoluteFill>
      <Backdrop color={color} y={640} fromY={660} />
      <Motif text="822" size={620} top={420} opacity={0.06} rotate={-7} />
      <Camera duration={durationInFrames} punchAt={[secondAt + 18, pickAt]}>
        <Swap to={swapAt}>
          <SourcePill at={-20} logo={INDEED_LOGO} text={params.source} top={276} />
          <div style={{ position: "absolute", left: ZONE.left, top: 400, width: w, ...cardMotion(frame, -30, 13) }}>
            <div
              style={{
                ...glass(w, false, color),
                padding: "20px 40px 36px",
                boxSizing: "border-box",
                display: "flex",
                justifyContent: "space-around",
                alignItems: "flex-end",
              }}
            >
              {bar(params.before, params.beforeLabel, firstAt, false)}
              {bar(params.after, params.afterLabel, secondAt, true)}
            </div>
          </div>
        </Swap>
        <Swap from={swapAt + 2}>
          <div
            style={{
              position: "absolute",
              left: ZONE.left,
              width: ZONE.width,
              top: 360,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 56,
            }}
          >
            {tags.map((t, i) => (
              <Tag
                key={t.text}
                at={swapAt + 2 + i * 3}
                text={t.text}
                color={t.color}
                icon={t.icon}
                size={64}
                lit={frame >= pickAt + 4 + i * 5}
              />
            ))}
          </div>
        </Swap>
      </Camera>
    </AbsoluteFill>
  );
}
