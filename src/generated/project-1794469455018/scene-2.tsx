import type { CSSProperties, ReactNode } from "react";
import { z } from "zod";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { field, useBrand, wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import {
  Backdrop,
  Camera,
  ChipIcon,
  Dock,
  GearIcon,
  Motif,
  PeopleIcon,
  SCENE_COLORS,
  UserIcon,
  ZONE,
  cardMotion,
  clampAll,
  glass,
  usePop,
} from "./shared";

export const description =
  "Job card 1 'Forward-deployed engineer': you sit next to a customer, then an AI chip snaps into the customer's workflow and its gear starts turning";

export const schema = z.object({
  title: z.string().default("Forward-deployed engineer"),
  customer: z.string().default("Customer"),
  stepIn: z.string().default("Orders"),
  stepOut: z.string().default("Done"),
  youOn: z.string().default("You"),
  customerOn: z.string().default("customer"),
  chipOn: z.string().default("make"),
  workOn: z.string().default("work"),
});
type Params = z.infer<typeof schema>;

export default function Scene2({ words, durationInFrames, params }: CodeSceneProps<Params>) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = useBrand();
  const color = SCENE_COLORS.blue;
  const youAt = wordFrame(words, params.youOn, 79);
  const custAt = wordFrame(words, params.customerOn, 95);
  const chipAt = wordFrame(words, params.chipOn, 111);
  const workAt = wordFrame(words, params.workOn, 126);
  const w = ZONE.width;

  const you = interpolate(frame, [youAt - 2, youAt + 6], [0, 1], clampAll);
  const cust = usePop(custAt);
  const snap = spring({ frame: frame - chipAt, fps, config: { damping: 13, stiffness: 200 } });
  const working = interpolate(frame, [workAt - 2, workAt + 8], [0, 1], clampAll);
  const spin = Math.max(0, frame - workAt) * 6;

  const node = (label: string, lit: number) => (
    <div
      style={{
        width: 190,
        height: 120,
        borderRadius: 28,
        background: `rgba(255,255,255,${0.06 + 0.06 * lit})`,
        border: `2px solid ${lit > 0.5 ? color : "rgba(255,255,255,0.16)"}`,
        boxShadow: lit > 0.5 ? `0 0 40px ${color}66` : "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: c.fontUi,
        fontWeight: 800,
        fontSize: 40,
        color: "#fff",
      }}
    >
      {label}
    </div>
  );
  // a dot running along each connector once the AI works
  const wire = (phase: number) => {
    const t = ((frame - workAt + phase) % 24) / 24;
    return (
      <div style={{ width: 70, height: 6, borderRadius: 3, background: "rgba(255,255,255,0.18)", position: "relative" }}>
        {working > 0 ? (
          <div
            style={{
              position: "absolute",
              top: -5,
              left: t * 56,
              width: 16,
              height: 16,
              borderRadius: 8,
              background: color,
              boxShadow: `0 0 16px ${color}`,
              opacity: working,
            }}
          />
        ) : null}
      </div>
    );
  };

  const avatar = (label: string, icon: ReactNode, lit: number, extra?: CSSProperties) => (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, ...extra }}>
      <div
        style={{
          width: 108,
          height: 108,
          borderRadius: 54,
          background: lit > 0.5 ? color : "rgba(255,255,255,0.08)",
          border: "2px solid rgba(255,255,255,0.18)",
          boxShadow: lit > 0.5 ? `0 0 50px ${color}88` : "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon}
      </div>
      <span style={{ fontFamily: c.fontUi, fontWeight: 700, fontSize: 36, color: lit > 0.5 ? "#fff" : "rgba(255,255,255,0.5)" }}>
        {label}
      </span>
    </div>
  );

  return (
    <AbsoluteFill>
      <Backdrop color={color} y={600} fromY={660} />
      <Motif text="CLIENT" size={420} top={460} opacity={0.06} rotate={-10} />
      <Camera duration={durationInFrames} punchAt={[chipAt]}>
        <div style={{ position: "absolute", left: ZONE.left, top: 266, width: w, ...cardMotion(frame, -30, 5) }}>
          <div style={{ ...glass(w, false, color), padding: "34px 44px 36px", boxSizing: "border-box" }}>
            {/* header: number + job */}
            <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
              <div
                style={{
                  width: 104,
                  height: 104,
                  flexShrink: 0,
                  borderRadius: 30,
                  background: color,
                  boxShadow: `0 0 50px ${color}88`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: c.fontUi,
                  fontWeight: 900,
                  fontSize: 70,
                  color: "#fff",
                }}
              >
                1
              </div>
              <div style={{ fontFamily: c.fontUi, fontWeight: 800, fontSize: 58, lineHeight: 1.05, color: "#fff", letterSpacing: -1 }}>
                {params.title}
              </div>
            </div>
            {/* you + the customer, side by side */}
            <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 60, marginTop: 26 }}>
              {avatar("You", <UserIcon size={64} color="#fff" />, you)}
              {frame >= custAt
                ? avatar(params.customer, <PeopleIcon size={64} color="#fff" />, 1, {
                    opacity: cust.opacity,
                    transform: `scale(${cust.scale})`,
                  })
                : avatar(params.customer, <PeopleIcon size={64} color="rgba(255,255,255,0.25)" />, 0, { opacity: 0.35 })}
            </div>
            {/* the customer's workflow: the AI chip snaps into the gap */}
            <div
              style={{
                marginTop: 28,
                padding: "20px 0",
                borderRadius: 32,
                background: "rgba(0,0,0,0.22)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 14,
              }}
            >
              {node(params.stepIn, working)}
              {wire(0)}
              <div
                style={{
                  width: 140,
                  height: 140,
                  borderRadius: 34,
                  border: frame < chipAt ? "3px dashed rgba(255,255,255,0.3)" : "none",
                  position: "relative",
                }}
              >
                {frame >= chipAt ? (
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: 34,
                      background: color,
                      boxShadow: `0 0 ${40 + 30 * working}px ${color}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transform: `translateY(${(1 - snap) * -260}px) rotate(${(1 - snap) * 25}deg) scale(${interpolate(snap, [0, 1], [1.3, 1])})`,
                    }}
                  >
                    <div style={{ position: "absolute", opacity: 1 - working }}>
                      <ChipIcon size={84} color="#fff" />
                    </div>
                    <div style={{ position: "absolute", opacity: working, transform: `rotate(${spin}deg)` }}>
                      <GearIcon size={84} color="#fff" />
                    </div>
                  </div>
                ) : null}
              </div>
              {wire(12)}
              {node(params.stepOut, working)}
            </div>
          </div>
        </div>
        <Dock active="fde" activeAt={4} color={color} />
      </Camera>
    </AbsoluteFill>
  );
}
