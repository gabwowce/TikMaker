import { z } from "zod";
import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { asset, field, useBrand, wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import {
  Backdrop,
  CLAUDE_LOGO,
  Camera,
  CheckIcon,
  Dock,
  Motif,
  OUT,
  SCENE_COLORS,
  UserIcon,
  ZONE,
  cardMotion,
  clampAll,
  glass,
  usePop,
} from "./shared";

export const description =
  "On one glass desk card a second person sits down beside a worker, a highlighter circles their pile of paperwork, and a Claude arrow sweeps in and clears the pile sheet by sheet into a green check";

export const schema = z.object({
  tag: z.string().default("slow work"),
  sitOn: z.string().default("sit"),
  circleOn: z.string().default("slow"),
  aiOn: z.string().default("AI"),
  doneOn: z.string().default("it."),
});
type Params = z.infer<typeof schema>;

const SHEETS = 7;

export default function Scene3({ words, durationInFrames, params }: CodeSceneProps<Params>) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = useBrand();
  const color = SCENE_COLORS.purple;
  const red = SCENE_COLORS.magenta;
  const green = SCENE_COLORS.teal;
  const sitAt = wordFrame(words, params.sitOn, 7);
  const circleAt = wordFrame(words, params.circleOn, 50) - 2;
  const aiAt = wordFrame(words, params.aiOn, 101) - 6;
  const doneAt = Math.max(aiAt + 18, wordFrame(words, params.doneOn, 114));

  const sit = spring({ frame: frame - sitAt, fps, config: { damping: 14, stiffness: 150 } });
  const draw = interpolate(frame, [circleAt, circleAt + 14], [0, 1], { ...clampAll, easing: OUT });
  const tagPop = usePop(circleAt + 8);
  const arrow = interpolate(frame, [aiAt, aiAt + 10], [0, 1], { ...clampAll, easing: OUT });
  const clearStart = aiAt + 8;
  const markFade = interpolate(frame, [clearStart, clearStart + 8], [1, 0], clampAll);
  const arrowOut = interpolate(frame, [doneAt - 4, doneAt + 4], [1, 0], clampAll);
  const check = usePop(doneAt);
  const w = ZONE.width;
  const cardH = 630;
  const pileCx = w / 2;
  const pileCy = 420;

  return (
    <AbsoluteFill>
      <Backdrop color={color} y={620} fromX={515} fromY={600} />
      <Motif text="by hand" size={360} top={560} rotate={-10} opacity={0.06} />
      <Camera duration={durationInFrames} punchAt={[circleAt + 6, doneAt]}>
        <div style={{ position: "absolute", left: ZONE.left, top: 300, width: w, ...cardMotion(frame, -30, 5, 0.7) }}>
          <div style={{ ...glass(w, false, color), height: cardH, position: "relative", overflow: "hidden" }}>
            {/* the worker and the engineer who sits down beside them */}
            <Avatar x={pileCx - 95} y={44} ring="rgba(255,255,255,0.35)" icon="rgba(255,255,255,0.85)" />
            <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${(1 - sit) * 520}px)`, opacity: frame >= sitAt ? 1 : 0 }}>
              <Avatar x={pileCx + 95} y={44} ring={color} icon="#ffffff" glow={color} />
            </div>

            {/* the pile of paperwork */}
            {Array.from({ length: SHEETS }).map((_, i) => {
              const k = SHEETS - 1 - i; // top sheet leaves first
              const t = frame - (clearStart + k * 2);
              const fly = interpolate(t, [0, 10], [0, 1], { ...clampAll, easing: OUT });
              const rot = ((i * 37) % 9) - 4;
              return (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    left: pileCx - 150,
                    top: pileCy - 50 - i * 16,
                    width: 300,
                    height: 190,
                    borderRadius: 14,
                    background: i % 2 ? "#f7f7f4" : "#ecebe6",
                    boxShadow: "0 6px 14px rgba(0,0,0,0.35)",
                    padding: "26px 28px",
                    boxSizing: "border-box",
                    transform: `translate(${fly * 560}px, ${-fly * 80}px) rotate(${rot + fly * 24}deg)`,
                    opacity: 1 - fly,
                  }}
                >
                  {[0.9, 0.7, 0.8, 0.5].map((lw, j) => (
                    <div key={j} style={{ width: `${lw * 100}%`, height: 14, borderRadius: 7, background: "rgba(27,29,34,0.22)", marginBottom: 18 }} />
                  ))}
                </div>
              );
            })}

            {/* the highlighter circle */}
            <svg width={w} height={cardH} style={{ position: "absolute", left: 0, top: 0, opacity: markFade }}>
              <path
                d={`M ${pileCx + 230} ${pileCy - 10} C ${pileCx + 245} ${pileCy - 230}, ${pileCx - 235} ${pileCy - 250}, ${pileCx - 240} ${pileCy - 20} C ${pileCx - 245} ${pileCy + 230}, ${pileCx + 225} ${pileCy + 240}, ${pileCx + 238} ${pileCy - 30}`}
                fill="none"
                stroke={red}
                strokeWidth={12}
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={`${draw} 1`}
                style={{ filter: `drop-shadow(0 0 12px ${red})` }}
              />
            </svg>
            {frame >= circleAt + 8 ? (
              <div
                style={{
                  position: "absolute",
                  right: 46,
                  top: pileCy - 205,
                  padding: "10px 26px",
                  borderRadius: 40,
                  background: red,
                  boxShadow: `0 10px 30px ${red}66`,
                  fontFamily: c.fontUi,
                  fontWeight: 800,
                  fontSize: 40,
                  color: "#fff",
                  opacity: tagPop.opacity * markFade,
                  transform: `scale(${tagPop.scale}) rotate(6deg)`,
                }}
              >
                {params.tag}
              </div>
            ) : null}

            {/* the AI arrow sweeping in */}
            {frame >= aiAt ? (
              <div
                style={{
                  position: "absolute",
                  left: interpolate(arrow, [0, 1], [-420, 20]),
                  top: pileCy - 50,
                  display: "flex",
                  alignItems: "center",
                  opacity: arrowOut,
                }}
              >
                <div
                  style={{
                    height: 110,
                    padding: "0 26px 0 18px",
                    borderRadius: "55px 0 0 55px",
                    background: color,
                    display: "flex",
                    alignItems: "center",
                    boxShadow: `0 0 60px ${color}`,
                  }}
                >
                  <div style={{ width: 80, height: 80, borderRadius: 40, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Img src={asset(CLAUDE_LOGO)} style={{ width: 56, height: 56 }} />
                  </div>
                </div>
                <svg width={70} height={150} viewBox="0 0 70 150" style={{ marginLeft: -1, filter: `drop-shadow(0 0 30px ${color})` }}>
                  <path d="M0 0 L70 75 L0 150 Z" fill={color} />
                </svg>
              </div>
            ) : null}

            {/* done */}
            {frame >= doneAt ? (
              <div
                style={{
                  position: "absolute",
                  left: pileCx - 105,
                  top: pileCy - 105,
                  width: 210,
                  height: 210,
                  borderRadius: 105,
                  background: green,
                  boxShadow: `0 0 90px ${green}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: check.opacity,
                  transform: `scale(${check.scale})`,
                }}
              >
                <CheckIcon size={130} color="#ffffff" stroke={6} />
              </div>
            ) : null}
          </div>
        </div>
        <Dock active="does" activeAt={2} color={color} />
      </Camera>
    </AbsoluteFill>
  );
}

function Avatar({ x, y, ring, icon, glow }: { x: number; y: number; ring: string; icon: string; glow?: string }) {
  const s = 130;
  return (
    <div
      style={{
        position: "absolute",
        left: x - s / 2,
        top: y,
        width: s,
        height: s,
        borderRadius: s / 2,
        background: "rgba(255,255,255,0.1)",
        border: `4px solid ${ring}`,
        boxShadow: glow ? `0 0 50px ${glow}` : "0 10px 24px rgba(0,0,0,0.4)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <UserIcon size={78} color={icon} />
    </div>
  );
}
