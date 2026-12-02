import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { LIGHT_TEXT, useBrand, wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import {
  Background,
  Camera,
  CheckIcon,
  clamp,
  COL,
  CounterTile,
  FRAMES,
  glass,
  GREEN,
  LIGHT_TEXT_SOFT,
  Motif,
  Phone,
  phoneSize,
  pop,
  prog,
  RED,
  Shot,
  Zones,
} from "./shared";

export const description =
  "Light scene: the video's frames flip past on the phone under the red zones while the big counter beside it drops 5, 3, 0 and turns green with a check";

const AMBER = "#f59e0b";

export default function Scene4({ words, durationInFrames }: CodeSceneProps) {
  const frame = useCurrentFrame();
  const c = useBrand();
  const r2 = wordFrame(words, "Round", 28);
  const threeAt = wordFrame(words, "three", 53) - 2;
  const r3 = wordFrame(words, "Round", 75, 6);
  const zeroAt = wordFrame(words, "zero", 101) - 2;

  const value = frame >= zeroAt ? 0 : frame >= threeAt ? 3 : 5;
  const color = value === 0 ? GREEN : value === 3 ? AMBER : RED;
  const hit = value === 0 ? zeroAt : value === 3 ? threeAt : -100;
  const punch = interpolate(frame, [hit, hit + 3, hit + 12], [1, 1.14, 1], clamp);
  const ok = frame >= zeroAt ? Math.min(pop(frame, zeroAt + 2), 1.1) : 0;

  const screenH = 680;
  const { w } = phoneSize(screenH);
  const sw = (screenH * 9) / 16;
  const px = 140;
  const py = 312;

  // a new frame every 9 frames until "zero", then the last one rests
  const FLIP = 9;
  const k = Math.floor(Math.min(frame, zeroAt) / FLIP);
  const flip = frame < zeroAt ? (frame % FLIP) / FLIP : 1;
  const fIn = interpolate(flip, [0, 0.35], [0, 1], clamp);
  const shot = FRAMES[(k + 1) % 6];
  const zonesHot = frame >= zeroAt ? 0 : 0.2;
  const greenGlow = prog(frame, zeroAt, 10);

  const rounds = [
    { label: "Round 1", v: "5", at: -100, col: RED },
    { label: "Round 2", v: frame >= threeAt ? "3" : "…", at: r2 - 2, col: AMBER },
    { label: "Round 3", v: frame >= zeroAt ? "0" : "…", at: r3 - 2, col: GREEN },
  ];
  const activeRound = frame >= r3 - 2 ? 2 : frame >= r2 - 2 ? 1 : 0;

  return (
    <AbsoluteFill>
      <Background color={COL.teal} light x={720} y={560} fromX={720} fromY={560}>
        <Motif light x={700} y={640} size={900} rotate={-6}>
          0
        </Motif>
      </Background>
      <Camera duration={durationInFrames} punchAt={zeroAt}>
        <Phone
          x={px}
          y={py}
          screenH={screenH}
          glow={greenGlow > 0 ? GREEN : undefined}
          style={{
            transform: `perspective(1200px) rotateY(${8 + Math.sin(frame / 30) * 3}deg) rotateX(3deg)`,
            translate: `0px ${Math.sin(frame / 14) * 8}px`,
            boxShadow: `0 20px 50px rgba(20,30,60,0.25), 0 0 ${90 * greenGlow}px ${GREEN}88`,
          }}
          src={
            <>
              <Shot src={FRAMES[k % 6]} />
              <Shot
                src={shot}
                style={{
                  opacity: fIn,
                  transform: `perspective(900px) rotateY(${(1 - fIn) * -60}deg)`,
                  transformOrigin: "0% 50%",
                }}
              />
              <Zones w={sw} h={screenH} top={1} right={1} hotTop={zonesHot} hotRight={zonesHot} />
            </>
          }
        />

        <CounterTile
          x={px + w + 30}
          y={300}
          w={300}
          h={318}
          light
          value={String(value)}
          color={color}
          punch={punch}
          tilt={-8}
          label={value === 0 ? "broken" : "left"}
          icon={
            value === 0 ? (
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 22,
                  background: GREEN,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  scale: `${ok}`,
                }}
              >
                <CheckIcon size={30} />
              </div>
            ) : undefined
          }
        />

        {rounds.map((r, i) => {
          const s = i === 0 ? 1 : Math.min(pop(frame, r.at, 13, 190), 1.06);
          const live = i === activeRound;
          return (
            <div
              key={r.label}
              style={{
                position: "absolute",
                left: px + w + 30,
                top: 660 + i * 128,
                width: 300,
                height: 100,
                boxSizing: "border-box",
                padding: "0 26px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                ...glass(true, 28),
                border: `2.5px solid ${live ? r.col : "rgba(255,255,255,1)"}`,
                boxShadow: live
                  ? `0 0 30px ${r.col}66, 0 20px 50px rgba(20,30,60,0.14)`
                  : "0 20px 50px rgba(20,30,60,0.12)",
                opacity: Math.min(1, s * 1.6),
                scale: `${interpolate(s, [0, 1], [0.6, 1])}`,
                translate: `${(1 - Math.min(s, 1)) * 60}px 0px`,
              }}
            >
              <div style={{ fontFamily: c.fontUi, fontWeight: 800, fontSize: 36, color: live ? LIGHT_TEXT : LIGHT_TEXT_SOFT }}>
                {r.label}
              </div>
              <div
                style={{
                  fontFamily: c.fontUi,
                  fontWeight: 800,
                  fontSize: 54,
                  color: r.col,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {r.v}
              </div>
            </div>
          );
        })}
      </Camera>
    </AbsoluteFill>
  );
}
