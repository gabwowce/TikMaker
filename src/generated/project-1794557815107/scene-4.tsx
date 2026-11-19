import type { ReactNode } from "react";
import { z } from "zod";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { field, useBrand, wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import {
  Backdrop,
  Camera,
  Dock,
  LIGHT_TEXT,
  LIGHT_TEXT_SOFT,
  LaptopCodeIcon,
  PeopleIcon,
  SCENE_COLORS,
  UserIcon,
  ZONE,
  clampAll,
  usePop,
} from "./shared";

export const description =
  "On a light scene a 'coder' half-card with a laptop and a 'people person' half-card with a handshake slide together and snap into one card, and one person badge lands on the seam";

export const schema = z.object({
  left: z.string().default("coder"),
  right: z.string().default("people person"),
  rightOn: z.string().default("people"),
  snapOn: z.string().default("Perfect"),
  glowOn: z.string().default("problems"),
});
type Params = z.infer<typeof schema>;

export default function Scene4({ words, durationInFrames, params }: CodeSceneProps<Params>) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = useBrand();
  const blue = SCENE_COLORS.blue;
  const amber = SCENE_COLORS.amber;
  const orange = SCENE_COLORS.orange;
  const rightAt = wordFrame(words, params.rightOn, 47) - 4;
  const snapAt = wordFrame(words, params.snapOn, 83) - 4;
  const glowAt = wordFrame(words, params.glowOn, 126);

  const rIn = spring({ frame: frame - rightAt, fps, config: { damping: 14, stiffness: 140 } });
  const snap = spring({ frame: frame - snapAt, fps, config: { damping: 13, stiffness: 220 } });
  const person = usePop(snapAt + 8);
  const glow = interpolate(frame, [glowAt - 2, glowAt + 6, glowAt + 30], [0, 1, 0.4], clampAll);
  const half = 360;
  const gap = 50;
  const top = 380;
  const h = 470;
  const inward = snap * (gap / 2);
  const tilt = (1 - snap) * 9;
  const float = Math.sin(frame / 14) * 8;
  const seamFlash = interpolate(frame, [snapAt + 4, snapAt + 7, snapAt + 20], [0, 1, 0], clampAll);
  const r = 40;

  return (
    <AbsoluteFill>
      <Backdrop light color={orange} y={620} fromX={515} fromY={620} />
      <Camera duration={durationInFrames} punchAt={[snapAt + 5]}>
        <div style={{ position: "absolute", left: 0, top: float, width: 1080, height: 1920, perspective: 1300 }}>
          <Half
            x={ZONE.left + inward}
            top={top}
            w={half}
            h={h}
            radius={`${r}px ${r * (1 - snap)}px ${r * (1 - snap)}px ${r}px`}
            rotY={tilt}
            color={blue}
            glow={glow}
            icon={<LaptopCodeIcon size={150} color="#ffffff" />}
            word={params.left}
            fontUi={c.fontUi}
          />
          {frame >= rightAt ? (
            <Half
              x={ZONE.left + half + gap - inward + (1 - rIn) * 600}
              top={top}
              w={half}
              h={h}
              radius={`${r * (1 - snap)}px ${r}px ${r}px ${r * (1 - snap)}px`}
              rotY={-tilt}
              color={amber}
              glow={glow}
              icon={<PeopleIcon size={140} color="#ffffff" stroke={3.4} />}
              word={params.right}
              fontUi={c.fontUi}
            />
          ) : null}
          {/* seam flash */}
          <div
            style={{
              position: "absolute",
              left: ZONE.center - 4,
              top,
              width: 8,
              height: h,
              background: orange,
              opacity: seamFlash,
              boxShadow: `0 0 50px ${orange}`,
            }}
          />
          {/* one person on the seam */}
          {frame >= snapAt + 8 ? (
            <div
              style={{
                position: "absolute",
                left: ZONE.center - 80,
                top: top - 90,
                width: 160,
                height: 160,
                borderRadius: 80,
                background: orange,
                border: "6px solid #ffffff",
                boxShadow: `0 14px 36px rgba(20,30,60,0.2), 0 0 ${50 + glow * 50}px ${orange}88`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: person.opacity,
                transform: `scale(${person.scale})`,
              }}
            >
              <UserIcon size={96} color="#ffffff" stroke={4} />
            </div>
          ) : null}
        </div>
        <Dock active="suits" activeAt={2} color={orange} light />
      </Camera>
    </AbsoluteFill>
  );
}

function Half({
  x,
  top,
  w,
  h,
  radius,
  rotY,
  color,
  glow,
  icon,
  word,
  fontUi,
}: {
  x: number;
  top: number;
  w: number;
  h: number;
  radius: string;
  rotY: number;
  color: string;
  glow: number;
  icon: ReactNode;
  word: string;
  fontUi: string;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top,
        width: w,
        height: h,
        borderRadius: radius,
        background: "#ffffff",
        boxShadow: `0 2px 10px rgba(20,30,60,0.08), 0 10px 26px rgba(20,30,60,0.10), 0 0 ${60 * glow}px ${color}40`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: 84,
        boxSizing: "border-box",
        transform: `rotateY(${rotY}deg)`,
      }}
    >
      <div
        style={{
          width: 220,
          height: 220,
          borderRadius: 60,
          background: color,
          boxShadow: `0 16px 40px ${color}66`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon}
      </div>
      <div style={{ marginTop: 30, fontFamily: fontUi, fontWeight: 700, fontSize: 36, color: LIGHT_TEXT_SOFT }}>Part</div>
      <div style={{ fontFamily: fontUi, fontWeight: 800, fontSize: 40, lineHeight: 1.1, color: LIGHT_TEXT, letterSpacing: -1, whiteSpace: "nowrap" }}>
        {word}
      </div>
    </div>
  );
}
