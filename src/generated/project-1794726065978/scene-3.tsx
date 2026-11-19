import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { useBrand, wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import { allowCentre, Badge, Bolt, clamp, Cursor, EASE_OUT, PROMPT_H, PromptCard, Stage, ZONE } from "./shared";

export const description =
  "A cursor clicks \"Allow\" on one identical prompt after another while a click counter climbs and an orange flow bar drains to empty";

const CMDS = ["npm test", "edit", "git diff", "npm test", "edit", "ls"];

export default function Scene3({ words, durationInFrames }: CodeSceneProps) {
  const frame = useCurrentFrame();
  const c = useBrand();

  const start = 4;
  const flowAt = wordFrame(words, "flow", 94) - 3;
  const goneAt = wordFrame(words, "gone", 103) - 2;
  const gap = 7;
  const lastClick = flowAt - 8;
  const clicks = Math.max(0, Math.floor((Math.min(frame, lastClick) - start) / gap) + 1);
  const clickFrame = start + (clicks - 1) * gap;
  const since = frame - clickFrame;
  const clicking = frame <= lastClick + 4;

  const card = { x: ZONE.x, y: 540, w: ZONE.w };
  const btn = allowCentre(card);
  const press = clicking && clicks > 0 ? interpolate(since, [0, 2, 5], [0, 1, 0], clamp) : 0;
  const swapIn = clicks > 0 ? interpolate(since, [1, 6], [0, 1], { ...clamp, easing: EASE_OUT }) : 1;
  const focusOut = interpolate(frame, [flowAt, flowAt + 8], [1, 0], clamp);

  const count = Math.round(interpolate(frame, [start, lastClick], [1, 47], clamp));
  const countPop = clicking ? interpolate(since, [0, 5], [1.08, 1], clamp) : 1;

  // flow: full → drained by the clicks → empty on "gone"
  const flow = interpolate(frame, [start, lastClick, goneAt, goneAt + 8], [1, 0.22, 0.22, 0], clamp);
  const flowHot = interpolate(frame, [flowAt, flowAt + 6], [0, 1], clamp);

  return (
    <AbsoluteFill>
      <Stage frame={frame} duration={durationInFrames}>
        {/* click counter */}
        <div
          style={{
            position: "absolute",
            left: ZONE.x,
            width: ZONE.w,
            top: 320,
            textAlign: "center",
            fontFamily: c.fontStrong,
            fontSize: 150 * c.widthFactor,
            lineHeight: "160px",
            color: c.text,
            scale: `${countPop}`,
            opacity: 0.35 + focusOut * 0.65,
          }}
        >
          <span style={{ color: c.textSoft }}>×</span>
          {count}
        </div>

        {/* the old prompt leaving up, the next identical one arriving */}
        {clicks > 1 && swapIn < 1 ? (
          <PromptCard
            rect={{ ...card, y: card.y - swapIn * 60 }}
            cmd={CMDS[(clicks - 2) % CMDS.length]}
            focus={0}
            style={{ opacity: (1 - swapIn) * 0.6 }}
          />
        ) : null}
        <PromptCard
          rect={{ ...card, y: card.y + (1 - swapIn) * 60 }}
          cmd={CMDS[Math.max(0, clicks - 1) % CMDS.length]}
          kind={CMDS[Math.max(0, clicks - 1) % CMDS.length] === "edit" ? "file" : "bash"}
          focus={focusOut}
          press={press}
          style={{ opacity: (clicks > 1 ? swapIn : 1) * (0.35 + focusOut * 0.65) }}
        />

        {/* cursor on the Allow button */}
        <div
          style={{
            position: "absolute",
            left: btn.x - 8,
            top: btn.y - 6,
            scale: `${1 - press * 0.12}`,
            opacity: focusOut,
          }}
        >
          <Cursor size={96} />
        </div>

        {/* flow bar */}
        <div
          style={{
            position: "absolute",
            left: ZONE.x,
            width: ZONE.w,
            top: card.y + PROMPT_H + 160,
            display: "flex",
            alignItems: "center",
            gap: 30,
          }}
        >
          <Badge size={110} bg={flowHot > 0.5 ? "rgba(255,112,36,0.16)" : "rgba(255,255,255,0.06)"}>
            <Bolt size={64} color={flowHot > 0.5 && flow > 0.01 ? c.accent : c.textSoft} />
          </Badge>
          <div
            style={{
              flex: 1,
              height: 60,
              borderRadius: 30,
              background: "rgba(255,255,255,0.07)",
              border: flowHot > 0.5 ? `3px solid ${c.accent}` : "1px solid rgba(255,255,255,0.12)",
              overflow: "hidden",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                width: `${flow * 100}%`,
                height: "100%",
                borderRadius: 30,
                background: flowHot > 0.5 ? c.accent : "#8a8d94",
                boxShadow: flowHot > 0.5 ? `0 0 30px ${c.accent}88` : undefined,
              }}
            />
          </div>
        </div>
      </Stage>
    </AbsoluteFill>
  );
}
