import { z } from "zod";
import { AbsoluteFill, Img, interpolate, useCurrentFrame } from "remotion";
import { asset, field, useBrand, wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import {
  Backdrop,
  BlocksIcon,
  CLAUDE_LOGO,
  Camera,
  CheckIcon,
  Dock,
  Motif,
  SCENE_COLORS,
  Tag,
  ZONE,
  clampAll,
  glass,
  usePop,
} from "./shared";

export const description =
  "A 'Builder' tag pops in; one small app block drops and clicks onto a big 'AI API' block, and both light up amber";

export const schema = z.object({
  tag: z.string().default("Builder"),
  app: z.string().default("Tiny app"),
  api: z.string().default("AI API"),
  dropOn: z.string().default("tiny"),
  litOn: z.string().default("API"),
});
type Params = z.infer<typeof schema>;

export default function Scene5({ words, durationInFrames, params }: CodeSceneProps<Params>) {
  const frame = useCurrentFrame();
  const c = useBrand();
  const color = SCENE_COLORS.amber;
  const dropAt = wordFrame(words, params.dropOn, 44);
  const litAt = wordFrame(words, params.litOn, 79);
  const clickAt = dropAt + 9;
  const w = ZONE.width;

  // hovering above, then dropping onto the API block with a small bounce
  const fall = interpolate(frame, [dropAt, clickAt], [0, 1], { ...clampAll, easing: (t) => t * t });
  const bounce = interpolate(frame, [clickAt, clickAt + 3, clickAt + 8], [0, -14, 0], clampAll);
  const hover = frame < dropAt ? Math.sin(frame / 10) * 10 : 0;
  const appY = interpolate(fall, [0, 1], [420, 560]) + bounce + hover;
  const tilt = interpolate(fall, [0, 1], [-8, 0]);
  const lit = interpolate(frame, [litAt - 2, litAt + 6], [0, 1], clampAll);
  const check = usePop(litAt + 2);
  const shake = interpolate(frame, [clickAt, clickAt + 2, clickAt + 6], [0, 6, 0], clampAll);

  return (
    <AbsoluteFill>
      <Backdrop color={color} y={680} fromY={620} />
      <Motif text="</>" size={560} top={480} opacity={0.06} rotate={-6} />
      <Camera duration={durationInFrames} punchAt={[clickAt, litAt]}>
        <div style={{ position: "absolute", left: ZONE.left, width: ZONE.width, top: 272, display: "flex", justifyContent: "center" }}>
          <Tag at={2} text={params.tag} color={color} icon={<BlocksIcon size={50} color="#fff" />} />
        </div>
        {/* the small app block */}
        <div
          style={{
            position: "absolute",
            left: ZONE.center - 200,
            top: appY,
            width: 400,
            height: 150,
            ...glass(400, false, lit > 0.5 ? color : undefined),
            background: lit > 0.5 ? color : "rgba(255,255,255,0.1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 20,
            transform: `perspective(1000px) rotateZ(${tilt}deg) rotateX(${tilt}deg)`,
          }}
        >
          <BlocksIcon size={64} color="#fff" />
          <span style={{ fontFamily: c.fontUi, fontWeight: 800, fontSize: 54, color: "#fff" }}>{params.app}</span>
          {frame >= litAt + 2 ? (
            <div
              style={{
                position: "absolute",
                right: -26,
                top: -26,
                width: 72,
                height: 72,
                borderRadius: 36,
                background: SCENE_COLORS.teal,
                boxShadow: `0 0 30px ${SCENE_COLORS.teal}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: check.opacity,
                transform: `scale(${check.scale})`,
              }}
            >
              <CheckIcon size={50} color="#fff" />
            </div>
          ) : null}
        </div>
        {/* the AI API block */}
        <div
          style={{
            position: "absolute",
            left: ZONE.left,
            width: w,
            top: 722 + shake,
            height: 200,
            ...glass(w, false, color),
            borderRadius: 44,
            background: `rgba(245,158,11,${0.12 + 0.5 * lit})`,
            boxShadow: `0 20px 50px rgba(0,0,0,0.5), 0 0 ${60 + 90 * lit}px ${color}${lit > 0.5 ? "cc" : "55"}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 28,
          }}
        >
          <div
            style={{
              width: 112,
              height: 112,
              borderRadius: 30,
              background: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Img src={asset(CLAUDE_LOGO)} style={{ width: 76, height: 76 }} />
          </div>
          <span style={{ fontFamily: c.fontUi, fontWeight: 900, fontSize: 84, color: "#fff", letterSpacing: -2 }}>{params.api}</span>
        </div>
        <Dock active="eng" activeAt={-10} color={SCENE_COLORS.purple} />
      </Camera>
    </AbsoluteFill>
  );
}
