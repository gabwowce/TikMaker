import { z } from "zod";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { field, useBrand, wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import {
  Backdrop,
  BoltIcon,
  Camera,
  CheckIcon,
  Dock,
  LIGHT_TEXT,
  LIGHT_TEXT_SOFT,
  Motif,
  PeopleIcon,
  SCENE_COLORS,
  Tag,
  UserIcon,
  ZONE,
  cardMotion,
  clampAll,
  glass,
} from "./shared";

export const description =
  "Light scene: a 'People person' tag pops in, then a friend's to-do card – a bolt runs through 'Send 40 invoices' and the task ticks itself off";

export const schema = z.object({
  tag: z.string().default("People person"),
  list: z.string().default("Friend's to-do"),
  task: z.string().default("Send 40 invoices"),
  tagOn: z.string().default("person"),
  automateOn: z.string().default("automate"),
  tickOn: z.string().default("task"),
});
type Params = z.infer<typeof schema>;

export default function Scene3({ words, durationInFrames, params }: CodeSceneProps<Params>) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = useBrand();
  const color = SCENE_COLORS.teal;
  const tagAt = wordFrame(words, params.tagOn, 9);
  const runAt = wordFrame(words, params.automateOn, 51);
  const tickAt = wordFrame(words, params.tickOn, 77);
  const w = ZONE.width;

  // the bolt runs across the task row, from the left edge to the checkbox
  const run = interpolate(frame, [runAt, tickAt], [0, 1], clampAll);
  const tick = spring({ frame: frame - tickAt, fps, config: { damping: 12, stiffness: 190 } });
  const done = frame >= tickAt;
  const strike = interpolate(frame, [tickAt, tickAt + 8], [0, 1], clampAll);

  const ghostRow = (wd: number, key: number) => (
    <div key={key} style={{ display: "flex", alignItems: "center", gap: 26, padding: "0 30px", height: 96 }}>
      <div style={{ width: 52, height: 52, borderRadius: 14, border: "3px solid rgba(20,30,60,0.14)" }} />
      <div style={{ width: wd, height: 26, borderRadius: 13, background: "rgba(20,30,60,0.08)" }} />
    </div>
  );

  return (
    <AbsoluteFill>
      <Backdrop color={color} light y={640} fromY={600} />
      <Motif text="TO-DO" light size={440} top={520} opacity={0.05} rotate={-9} />
      <Camera duration={durationInFrames} punchAt={[tickAt]}>
        <div style={{ position: "absolute", left: ZONE.left, width: ZONE.width, top: 272, display: "flex", justifyContent: "center" }}>
          <Tag at={tagAt - 4} text={params.tag} color={color} light icon={<PeopleIcon size={50} color="#fff" />} />
        </div>
        <div style={{ position: "absolute", left: ZONE.left, top: 440, width: w, ...cardMotion(frame, -30, 9) }}>
          <div style={{ ...glass(w, true, color), padding: "34px 30px 30px", boxSizing: "border-box" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "0 30px 18px" }}>
              <div
                style={{
                  width: 70,
                  height: 70,
                  borderRadius: 35,
                  background: `${color}22`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <UserIcon size={44} color={color} />
              </div>
              <span style={{ fontFamily: c.fontUi, fontWeight: 800, fontSize: 50, color: LIGHT_TEXT, letterSpacing: -0.5 }}>
                {params.list}
              </span>
            </div>
            {/* the one task, big */}
            <div
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                gap: 26,
                padding: "0 30px",
                height: 132,
                borderRadius: 30,
                background: done ? `${color}1f` : "rgba(20,30,60,0.04)",
                border: `2.5px solid ${run > 0 ? color : "rgba(20,30,60,0.08)"}`,
                overflow: "hidden",
              }}
            >
              {/* the automation's trail */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: `${run * 100}%`,
                  background: `linear-gradient(90deg, ${color}00, ${color}33)`,
                }}
              />
              <div
                style={{
                  width: 64,
                  height: 64,
                  flexShrink: 0,
                  borderRadius: 18,
                  border: done ? "none" : "3.5px solid rgba(20,30,60,0.25)",
                  background: done ? color : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: `scale(${done ? interpolate(tick, [0, 1], [0.5, 1]) : 1})`,
                  boxShadow: done ? `0 0 30px ${color}88` : "none",
                  zIndex: 1,
                }}
              >
                {done ? <CheckIcon size={48} color="#fff" /> : null}
              </div>
              <div style={{ position: "relative", zIndex: 1 }}>
                <span style={{ fontFamily: c.fontUi, fontWeight: 800, fontSize: 52, color: done ? LIGHT_TEXT_SOFT : LIGHT_TEXT }}>
                  {params.task}
                </span>
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: "54%",
                    height: 5,
                    borderRadius: 3,
                    width: `${strike * 100}%`,
                    background: LIGHT_TEXT_SOFT,
                  }}
                />
              </div>
              {/* the bolt chip running through */}
              {frame >= runAt && frame < tickAt + 10 ? (
                <div
                  style={{
                    position: "absolute",
                    top: 26,
                    left: interpolate(run, [0, 1], [-90, 610]),
                    width: 80,
                    height: 80,
                    borderRadius: 40,
                    background: color,
                    boxShadow: `0 0 40px ${color}, -40px 0 50px ${color}55`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: interpolate(frame, [tickAt, tickAt + 10], [1, 0], clampAll),
                    zIndex: 2,
                  }}
                >
                  <BoltIcon size={48} color="#fff" />
                </div>
              ) : null}
            </div>
            <div style={{ marginTop: 10 }}>{[340, 260].map((wd, i) => ghostRow(wd, i))}</div>
          </div>
        </div>
        <Dock active="fde" activeAt={-10} color={SCENE_COLORS.blue} light />
      </Camera>
      {/* a soft dark plate behind the caption band (y 1130–1336): the video's
          captions are white, and on this off-white scene they would wash out.
          Outside the Camera so it stays still under the still captions. */}
      <div
        style={{
          position: "absolute",
          left: -60,
          width: 1200,
          top: 1060,
          height: 350,
          // feathered: dark under both caption lines, no hard edge on the light page
          background:
            "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(12,17,30,0.93) 0%, rgba(12,17,30,0.9) 52%, rgba(12,17,30,0.55) 76%, rgba(12,17,30,0) 100%)",
        }}
      />
    </AbsoluteFill>
  );
}
