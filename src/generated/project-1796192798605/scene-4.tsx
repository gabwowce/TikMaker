import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CAPTION_BOTTOM, CAPTION_TOP, LIGHT_TEXT, useBrand, wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import {
  Background,
  Camera,
  CheckIcon,
  clamp,
  COL,
  CounterTile,
  CX,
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
  "Light scene: one big centred counter drops 5, 3, 0 and turns green with a check, a small tilted phone flips through the final frames behind it and three round rows sit under it";

const AMBER = "#f59e0b";

// The counter tile is drawn at 300x318 and scaled up as one piece, so its
// number, label and check grow together.
const TILE_W = 300;
const TILE_H = 336;
const TILE_SCALE = 1.45;
const TILE_TOP = 266;
const ROW_W = 440;
const ROW_H = 74;
const ROW_GAP = 12;
const ROWS_TOP = TILE_TOP + TILE_H * TILE_SCALE + 48;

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
  const greenGlow = prog(frame, zeroAt, 10);

  // the small phone behind the counter, on the left
  const screenH = 430;
  const sw = (screenH * 9) / 16;
  const { w: phoneW } = phoneSize(screenH);
  const px = 150;
  const py = 360;

  // a new frame every 9 frames until "zero", then the last one rests
  const FLIP = 9;
  const k = Math.floor(Math.min(frame, zeroAt) / FLIP);
  const flip = frame < zeroAt ? (frame % FLIP) / FLIP : 1;
  const fIn = interpolate(flip, [0, 0.35], [0, 1], clamp);
  const zonesHot = frame >= zeroAt ? 0 : 0.2;

  const rounds = [
    { label: "Round 1", v: "5", at: -100, col: RED },
    { label: "Round 2", v: frame >= threeAt ? "3" : "…", at: r2 - 2, col: AMBER },
    { label: "Round 3", v: frame >= zeroAt ? "0" : "…", at: r3 - 2, col: GREEN },
  ];
  const activeRound = frame >= r3 - 2 ? 2 : frame >= r2 - 2 ? 1 : 0;

  return (
    <AbsoluteFill>
      <Background color={COL.teal} light x={CX} y={560} fromX={720} fromY={560}>
        <Motif light x={CX} y={640} size={900} rotate={-6}>
          0
        </Motif>
      </Background>
      <Camera duration={durationInFrames} punchAt={zeroAt}>
        {/* the final frames, small and tilted back, behind the counter */}
        <Phone
          x={px}
          y={py}
          screenH={screenH}
          style={{
            transform: `perspective(1200px) rotateY(${22 + Math.sin(frame / 30) * 3}deg) rotateZ(-6deg)`,
            translate: `0px ${Math.sin(frame / 16) * 8}px`,
            boxShadow: "0 16px 40px rgba(20,30,60,0.22)",
            opacity: 0.9,
          }}
          src={
            <>
              <Shot src={FRAMES[k % 6]} />
              <Shot
                src={FRAMES[(k + 1) % 6]}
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

        {/* the one dominant thing: the counter, centred */}
        <div
          style={{
            position: "absolute",
            left: CX - TILE_W / 2,
            top: TILE_TOP,
            width: TILE_W,
            height: TILE_H,
            scale: `${TILE_SCALE}`,
            transformOrigin: "50% 0%",
          }}
        >
          {/* a solid backing so the phone does not show through the glass */}
          <div
            style={{
              position: "absolute",
              inset: 6,
              borderRadius: 56,
              background: "#ffffff",
              transform: `perspective(1200px) rotateY(${-6 + Math.sin(frame / 30) * 3}deg) rotateX(3deg)`,
              translate: `0px ${Math.sin(frame / 14) * 8}px`,
            }}
          />
          <CounterTile
            x={0}
            y={0}
            w={TILE_W}
            h={TILE_H}
            light
            value={String(value)}
            color={color}
            punch={punch}
            tilt={-6}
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
                    boxShadow: `0 0 ${40 * greenGlow}px ${GREEN}`,
                  }}
                >
                  <CheckIcon size={30} />
                </div>
              ) : undefined
            }
          />
        </div>

        {/* Round 1 / 2 / 3 – one compact column under the counter */}
        {rounds.map((r, i) => {
          const s = i === 0 ? 1 : Math.min(pop(frame, r.at, 13, 190), 1.06);
          const live = i === activeRound;
          return (
            <div
              key={r.label}
              style={{
                position: "absolute",
                left: CX - ROW_W / 2,
                top: ROWS_TOP + i * (ROW_H + ROW_GAP),
                width: ROW_W,
                height: ROW_H,
                boxSizing: "border-box",
                padding: "0 30px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                ...glass(true, 26),
                border: `2.5px solid ${live ? r.col : "rgba(255,255,255,1)"}`,
                boxShadow: live
                  ? `0 0 30px ${r.col}66, 0 16px 40px rgba(20,30,60,0.14)`
                  : "0 16px 40px rgba(20,30,60,0.12)",
                opacity: Math.min(1, s * 1.6),
                scale: `${interpolate(s, [0, 1], [0.6, 1])}`,
                translate: `0px ${(1 - Math.min(s, 1)) * 40}px`,
              }}
            >
              <div style={{ fontFamily: c.fontUi, fontWeight: 800, fontSize: 36, color: live ? LIGHT_TEXT : LIGHT_TEXT_SOFT }}>
                {r.label}
              </div>
              <div
                style={{
                  fontFamily: c.fontUi,
                  fontWeight: 800,
                  fontSize: 52,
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

      {/* a solid dark plate behind the caption band, so the light captions read on this light scene */}
      <div
        style={{
          position: "absolute",
          left: 130,
          top: CAPTION_TOP - 16,
          width: 820,
          height: Math.min(150, CAPTION_BOTTOM - CAPTION_TOP),
          borderRadius: 44,
          background: "#111318",
          boxShadow: "0 20px 50px rgba(20,30,60,0.28)",
        }}
      />
    </AbsoluteFill>
  );
}
