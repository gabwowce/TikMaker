import { z } from "zod";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { field, useBrand, wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import {
  Backdrop,
  BookIcon,
  Camera,
  CheckListIcon,
  CursorIcon,
  Dock,
  LIGHT_TEXT,
  LIGHT_TEXT_SOFT,
  Motif,
  SCENE_COLORS,
  SparkIcon,
  Tag,
  ZONE,
  cardMotion,
  clampAll,
  glass,
} from "./shared";

export const description =
  "Light scene: a 'Field expert' tag pops in; on an AI training platform's application card a cursor clicks Apply and a big 'Sent' stamp lands";

export const schema = z.object({
  tag: z.string().default("Field expert"),
  platform: z.string().default("AI training platform"),
  fields: z.string().default("Medicine, Law, Finance"),
  button: z.string().default("Apply"),
  stamp: z.string().default("Sent"),
  clickOn: z.string().default("apply"),
  stampOn: z.string().default("platform"),
});
type Params = z.infer<typeof schema>;

export default function Scene7({ words, durationInFrames, params }: CodeSceneProps<Params>) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = useBrand();
  const color = SCENE_COLORS.purple;
  const clickAt = wordFrame(words, params.clickOn, 38);
  const stampAt = wordFrame(words, params.stampOn, 75);
  const chips = params.fields.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 3);
  const w = ZONE.width;

  // the cursor glides to the button and clicks
  const move = interpolate(frame, [clickAt - 22, clickAt - 2], [0, 1], { ...clampAll, easing: (t) => 1 - Math.pow(1 - t, 3) });
  const press = interpolate(frame, [clickAt - 2, clickAt, clickAt + 5], [1, 0.9, 1], clampAll);
  const ripple = interpolate(frame, [clickAt, clickAt + 14], [0, 1], clampAll);
  const pressed = frame >= clickAt;
  const stamp = spring({ frame: frame - stampAt, fps, config: { damping: 11, stiffness: 220 } });
  // the chip of "your field" lights up when the field is said
  const fieldLit = frame >= 14;

  return (
    <AbsoluteFill>
      <Backdrop color={color} light y={660} fromY={640} />
      <Motif text="APPLY" light size={420} top={540} opacity={0.05} rotate={-8} />
      <Camera duration={durationInFrames} punchAt={[stampAt]}>
        <div style={{ position: "absolute", left: ZONE.left, width: ZONE.width, top: 272, display: "flex", justifyContent: "center" }}>
          <Tag at={2} text={params.tag} color={color} light icon={<BookIcon size={50} color="#fff" />} />
        </div>
        <div style={{ position: "absolute", left: ZONE.left, top: 440, width: w, ...cardMotion(frame, -30, 7) }}>
          <div style={{ ...glass(w, true, color), padding: "36px 40px 40px", boxSizing: "border-box", position: "relative" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <div
                style={{
                  width: 76,
                  height: 76,
                  borderRadius: 22,
                  background: `${color}1f`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <SparkIcon size={48} color={color} />
              </div>
              <span style={{ fontFamily: c.fontUi, fontWeight: 800, fontSize: 50, color: LIGHT_TEXT, letterSpacing: -0.5 }}>
                {params.platform}
              </span>
            </div>
            <div style={{ display: "flex", gap: 20, marginTop: 34, justifyContent: "center" }}>
              {chips.map((ch, i) => {
                const on = i === 0 && fieldLit;
                return (
                  <div
                    key={i}
                    style={{
                      padding: "16px 28px",
                      borderRadius: 40,
                      fontFamily: c.fontUi,
                      fontWeight: 700,
                      fontSize: 38,
                      color: on ? "#fff" : LIGHT_TEXT_SOFT,
                      background: on ? color : "rgba(20,30,60,0.05)",
                      border: on ? "none" : "2px solid rgba(20,30,60,0.08)",
                      boxShadow: on ? `0 8px 24px ${color}55` : "none",
                    }}
                  >
                    {ch}
                  </div>
                );
              })}
            </div>
            <div style={{ position: "relative", marginTop: 40, display: "flex", justifyContent: "center" }}>
              <div
                style={{
                  width: 480,
                  height: 120,
                  borderRadius: 60,
                  background: pressed ? color : LIGHT_TEXT,
                  boxShadow: pressed ? `0 14px 40px ${color}77` : "0 10px 30px rgba(20,30,60,0.25)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 18,
                  transform: `scale(${press})`,
                  fontFamily: c.fontUi,
                  fontWeight: 800,
                  fontSize: 54,
                  color: "#fff",
                }}
              >
                <CheckListIcon size={52} color="#fff" />
                {params.button}
              </div>
              {pressed && ripple < 1 ? (
                <div
                  style={{
                    position: "absolute",
                    // centred on the cursor's tip
                    left: w / 2 + 27,
                    top: 34,
                    width: 80,
                    height: 80,
                    borderRadius: 40,
                    border: `4px solid ${color}`,
                    opacity: 1 - ripple,
                    transform: `scale(${1 + ripple * 2.5})`,
                  }}
                />
              ) : null}
              {/* cursor */}
              <div
                style={{
                  position: "absolute",
                  left: interpolate(move, [0, 1], [w - 140, w / 2 + 50]),
                  top: interpolate(move, [0, 1], [190, 66]),
                  transform: `scale(${press})`,
                  opacity: interpolate(frame, [stampAt, stampAt + 8], [1, 0], clampAll),
                }}
              >
                <CursorIcon size={80} color="#ffffff" />
              </div>
            </div>
            {/* the stamp */}
            {frame >= stampAt ? (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 236,
                  display: "flex",
                  justifyContent: "center",
                  pointerEvents: "none",
                }}
              >
                <div
                  style={{
                    padding: "6px 50px",
                    border: `10px solid ${SCENE_COLORS.teal}`,
                    borderRadius: 30,
                    background: "rgba(255,255,255,0.92)",
                    fontFamily: c.fontUi,
                    fontWeight: 900,
                    fontSize: 116,
                    lineHeight: 1.1,
                    letterSpacing: 4,
                    textTransform: "uppercase",
                    color: SCENE_COLORS.teal,
                    opacity: interpolate(frame - stampAt, [0, 3], [0, 1], clampAll),
                    transform: `rotate(-10deg) scale(${interpolate(stamp, [0, 1], [2.2, 1])})`,
                    boxShadow: "0 20px 50px rgba(20,30,60,0.2)",
                  }}
                >
                  {params.stamp}
                </div>
              </div>
            ) : null}
          </div>
        </div>
        <Dock active="trainer" activeAt={-10} color={SCENE_COLORS.teal} light />
      </Camera>
    </AbsoluteFill>
  );
}
