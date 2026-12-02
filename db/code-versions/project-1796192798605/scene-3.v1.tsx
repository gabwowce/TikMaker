import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { useBrand, wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import {
  Background,
  Camera,
  clamp,
  COL,
  CounterTile,
  EASE,
  FRAMES,
  glass,
  Motif,
  Phone,
  phoneSize,
  pop,
  prog,
  RED,
  Shot,
  WarnIcon,
  Zones,
} from "./shared";

export const description =
  "A phone with TikTok's covered zones in red sits beside a big red 5; three red warning chips stack up as each problem is named and the phone lights the matching spot";

const PROBLEMS = ["Under buttons", "White on light", "Two focuses"];

export default function Scene3({ words, durationInFrames }: CodeSceneProps) {
  const frame = useCurrentFrame();
  const c = useBrand();
  const fiveAt = wordFrame(words, "five", 23);
  const at = [
    wordFrame(words, "text", 64) - 3,
    wordFrame(words, "key", 123) - 3,
    wordFrame(words, "two", 183) - 3,
  ];

  // count 0 → 5, landing on "five"
  const run = interpolate(frame, [Math.max(0, fiveAt - 22), fiveAt], [0, 1], { ...clamp, easing: EASE });
  const n = Math.round(run * 5);
  const punch = interpolate(frame, [fiveAt, fiveAt + 3, fiveAt + 12], [1, 1.12, 1], clamp);

  const screenH = 680;
  const { w } = phoneSize(screenH);
  const sw = (screenH * 9) / 16;
  const px = 140;
  const py = 312;

  const step = at.filter((a) => frame >= a).length - 1; // which problem is named
  const shot = step >= 2 ? FRAMES[4] : step >= 1 ? FRAMES[2] : FRAMES[0];
  const swapIn = step >= 1 ? prog(frame, at[step], 10) : 1;
  const hot1 = step === 0 ? 0.5 + Math.sin((frame - at[0]) / 5) * 0.5 : 0;
  const glowA = step === 1 ? prog(frame, at[1] + 4, 10) : 0;
  const glowB = step === 2 ? prog(frame, at[2] + 4, 10) : 0;
  const alt = Math.sin(frame / 6);

  const Glow = ({ x, y, r, o }: { x: number; y: number; r: number; o: number }) => (
    <div
      style={{
        position: "absolute",
        left: x * sw - r,
        top: y * screenH - r * 0.55,
        width: r * 2,
        height: r * 1.1,
        borderRadius: "50%",
        border: `4px solid ${RED}`,
        boxShadow: `0 0 30px ${RED}, inset 0 0 30px ${RED}88`,
        opacity: o,
        scale: `${interpolate(o, [0, 1], [1.3, 1])}`,
      }}
    />
  );

  return (
    <AbsoluteFill>
      <Background color={COL.magenta} x={720} y={560} fromX={540} fromY={620}>
        <Motif x={700} y={640} size={900} rotate={-6}>
          5
        </Motif>
      </Background>
      <Camera duration={durationInFrames} punchAt={fiveAt}>
        <Phone
          x={px}
          y={py}
          screenH={screenH}
          glow={RED}
          style={{
            transform: `perspective(1200px) rotateY(${8 + Math.sin(frame / 30) * 3}deg) rotateX(3deg)`,
            translate: `0px ${Math.sin(frame / 14) * 8}px`,
          }}
          src={
            <>
              <Shot src={shot} style={{ opacity: swapIn, scale: `${interpolate(swapIn, [0, 1], [1.08, 1])}` }} />
              <Zones w={sw} h={screenH} top={1} right={1} hotTop={hot1} hotRight={hot1} />
              {/* the white word on a light frame */}
              <Glow x={0.5} y={0.135} r={sw * 0.42} o={glowA} />
              {/* two things fighting */}
              <Glow x={0.5} y={0.135} r={sw * 0.34} o={glowB * (0.55 + alt * 0.45)} />
              <Glow x={0.5} y={0.33} r={sw * 0.48} o={glowB * (0.55 - alt * 0.45)} />
            </>
          }
        />

        <CounterTile
          x={px + w + 30}
          y={300}
          w={300}
          h={318}
          value={String(n)}
          color={RED}
          punch={punch}
          tilt={-8}
          label="broken"
          icon={<WarnIcon size={40} />}
        />

        {PROBLEMS.map((p, i) => {
          const s = Math.min(pop(frame, at[i], 13, 190), 1.06);
          const live = i === step;
          return (
            <div
              key={p}
              style={{
                position: "absolute",
                left: px + w + 30,
                top: 660 + i * 128,
                width: 300,
                height: 100,
                boxSizing: "border-box",
                padding: "0 20px",
                display: "flex",
                alignItems: "center",
                gap: 14,
                ...glass(false, 28),
                border: `2px solid ${live ? RED : "rgba(255,255,255,0.14)"}`,
                boxShadow: live
                  ? `0 0 34px ${RED}88, 0 20px 50px rgba(0,0,0,0.45)`
                  : "0 20px 50px rgba(0,0,0,0.4)",
                opacity: Math.min(1, s * 1.6),
                scale: `${interpolate(s, [0, 1], [0.6, 1])}`,
                translate: `${(1 - Math.min(s, 1)) * 60}px 0px`,
              }}
            >
              <WarnIcon size={46} />
              <div
                style={{
                  fontFamily: c.fontUi,
                  fontWeight: 800,
                  fontSize: 34,
                  lineHeight: 1.05,
                  color: "#fff",
                  whiteSpace: "nowrap",
                }}
              >
                {p}
              </div>
            </div>
          );
        })}
      </Camera>
    </AbsoluteFill>
  );
}
