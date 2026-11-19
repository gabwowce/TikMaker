import { z } from "zod";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { field, useBrand, wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import { Notebook } from "./notebook";
import {
  Backdrop,
  CalendarIcon,
  Camera,
  Dock,
  Motif,
  OUT,
  SCENE_COLORS,
  Stopwatch,
  ZONE,
  cardMotion,
  clampAll,
  usePop,
} from "./shared";

export const description =
  "A shop's paper order notebook fills up line by line in handwriting under a 'This week · 1 boring task' pill, and a stopwatch on its corner starts sweeping";

export const schema = z.object({
  week: z.string().default("This week"),
  task: z.string().default("1 boring task"),
  heading: z.string().default("Orders"),
  weekOn: z.string().default("week"),
  taskOn: z.string().default("boring"),
  writeOn: z.string().default("pick"),
  timeOn: z.string().default("Time"),
});
type Params = z.infer<typeof schema>;

export default function Scene5({ words, durationInFrames, params }: CodeSceneProps<Params>) {
  const frame = useCurrentFrame();
  const c = useBrand();
  const color = SCENE_COLORS.amber;
  const weekAt = wordFrame(words, params.weekOn, 17) - 3;
  const taskAt = wordFrame(words, params.taskOn, 45) - 2;
  const writeAt = wordFrame(words, params.writeOn, 30);
  const handAt = wordFrame(words, "hand", 121);
  const timeAt = wordFrame(words, params.timeOn, 141) - 2;
  const pill = usePop(weekAt);
  const task = interpolate(frame, [taskAt, taskAt + 10], [0, 1], { ...clampAll, easing: OUT });
  const sweep = Math.max(0, (frame - timeAt) / 60);
  const started = interpolate(frame, [timeAt, timeAt + 4], [0, 1], clampAll);
  const bump = interpolate(frame, [timeAt, timeAt + 4, timeAt + 12], [0, 0.1, 0], clampAll);
  const rows = 5;
  const per = Math.max(8, (handAt + 6 - writeAt) / rows);

  return (
    <AbsoluteFill>
      <Backdrop light color={color} y={640} fromX={515} fromY={620} />
      <Motif text="by hand" size={380} top={600} rotate={-10} opacity={0.05} light />
      <Camera duration={durationInFrames} punchAt={[timeAt + 2]}>
        {/* This week · 1 boring task */}
        {frame >= weekAt ? (
          <div
            style={{
              position: "absolute",
              left: ZONE.left,
              width: ZONE.width,
              top: 262,
              display: "flex",
              justifyContent: "center",
              opacity: pill.opacity,
              transform: `scale(${pill.scale})`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                height: 92,
                padding: "0 34px 0 22px",
                borderRadius: 46,
                background: color,
                boxShadow: `0 12px 30px ${color}55, 0 0 70px ${color}55`,
                whiteSpace: "nowrap",
                fontFamily: c.fontUi,
                fontWeight: 800,
                fontSize: 46,
                color: "#1b1d22",
              }}
            >
              <CalendarIcon size={50} color="#1b1d22" stroke={4} />
              <span>{params.week}</span>
              <span
                style={{
                  display: "inline-block",
                  overflow: "hidden",
                  maxWidth: task * 420,
                  opacity: task,
                }}
              >
                · {params.task}
              </span>
            </div>
          </div>
        ) : null}

        <Notebook
          left={170}
          top={412}
          width={690}
          height={500}
          heading={params.heading}
          rows={rows}
          rowProgress={(i) => interpolate(frame, [writeAt + i * per, writeAt + (i + 1) * per], [0, 1], clampAll)}
          style={cardMotion(frame, -30, 9, 0.6)}
        />

        {/* the stopwatch on the notebook's corner */}
        <div
          style={{
            position: "absolute",
            left: 672,
            top: 436 + Math.sin(frame / 15) * 5,
            transform: `scale(${1 + bump}) rotate(${6 - started * 6}deg)`,
            opacity: 0.75 + started * 0.25,
          }}
        >
          <Stopwatch size={200} sweep={sweep} color={color} light />
        </div>

        <Dock active="start" activeAt={weekAt} color={color} light />
      </Camera>
    </AbsoluteFill>
  );
}
