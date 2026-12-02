import { AbsoluteFill, Img, interpolate, useCurrentFrame } from "remotion";
import { wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import {
  Background,
  BEZEL,
  Camera,
  CheckIcon,
  clamp,
  COL,
  CX,
  FRAMES,
  glass,
  GREEN,
  Motif,
  pop,
  prog,
  RED,
  Zones,
} from "./shared";

export const description =
  "A finished video frame plays landscape (16:9) in a wide laptop card with a green check, morphs into a portrait phone, and TikTok's top bar and button column slam over it as red zones";

export default function Scene1({ words, durationInFrames }: CodeSceneProps) {
  const frame = useCurrentFrame();
  const fineAt = wordFrame(words, "fine", 23);
  const phoneAt = wordFrame(words, "phone", 85) - 6;
  const breaksAt = wordFrame(words, "breaks", 108) - 3;

  const m = prog(frame, phoneAt, 16); // laptop → phone
  const ok = Math.min(pop(frame, fineAt - 2), 1.1) * (1 - m);

  // laptop card with a 16:9 screen → phone with a 9:16 screen, 720 tall
  const PAD = 24;
  const BAR = 84;
  const lapW = 722; // card 770 wide: x 130–900
  const lapH = (lapW * 9) / 16;
  const screenH = 720;
  const phoneScrW = (screenH * 9) / 16;
  const scrW = interpolate(m, [0, 1], [lapW, phoneScrW]);
  const scrH = interpolate(m, [0, 1], [lapH, screenH]);
  const scrX = interpolate(m, [0, 1], [PAD, BEZEL]);
  const scrY = interpolate(m, [0, 1], [BAR, BEZEL]);
  const w = scrW + scrX * 2;
  const h = scrY + scrH + interpolate(m, [0, 1], [PAD, BEZEL]);
  const cy = 650;
  const radius = interpolate(m, [0, 1], [48, 58]);

  // On the laptop the video plays landscape: the frame's headline + card
  // (y 9–57 % of the portrait frame) fill the 16:9 screen, its dark backdrop
  // runs out to the edges. On the phone the whole portrait frame fills it.
  const CONTENT_TOP = 0.09;
  const CONTENT_H = 0.48;
  const lapImgH = (lapH * 0.9) / CONTENT_H;
  const imgH = interpolate(m, [0, 1], [lapImgH, screenH]);
  const imgW = (imgH * 9) / 16;
  const imgY = interpolate(m, [0, 1], [lapH * 0.05 - CONTENT_TOP * lapImgH, 0]);

  const top = prog(frame, breaksAt, 10);
  const right = prog(frame, breaksAt + 4, 10);
  const hot = interpolate(frame, [breaksAt + 4, breaksAt + 10, breaksAt + 30], [0, 1, 0.35], clamp);
  const shake = frame >= breaksAt + 4 && frame < breaksAt + 12 ? Math.sin(frame * 2.7) * 9 : 0;
  const tilt = interpolate(m, [0, 0.5, 1], [0, 10, 0]) + Math.sin(frame / 30) * 2.5;

  return (
    <AbsoluteFill>
      <Background color={COL.magenta} y={620}>
        <Motif size={560}>9:16</Motif>
      </Background>
      <Camera duration={durationInFrames} punchAt={breaksAt + 4}>
        <div
          style={{
            position: "absolute",
            left: CX - w / 2 + shake,
            top: cy - h / 2,
            width: w,
            height: h,
            borderRadius: radius,
            overflow: "hidden",
            transform: `perspective(1200px) rotateY(${tilt}deg) rotateX(${4 * (1 - m)}deg)`,
            translate: `0px ${Math.sin(frame / 14) * 8}px`,
            ...glass(false, radius),
            boxShadow: `0 8px 16px rgba(0,0,0,0.25), 0 32px 80px rgba(0,0,0,0.5), 0 0 ${80 * hot}px ${RED}88`,
          }}
        >
          {/* the phone body fades in under the morph */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(160deg, #2a2d35, #0c0d11 40%, #1a1c22)",
              opacity: m,
            }}
          />
          {/* the laptop's title bar */}
          <div
            style={{
              height: BAR,
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "0 34px",
              opacity: 1 - m,
              position: "relative",
            }}
          >
            {[0, 1, 2].map((i) => (
              <div key={i} style={{ width: 18, height: 18, borderRadius: 9, background: "rgba(255,255,255,0.22)" }} />
            ))}
            <div style={{ flex: 1 }} />
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: 30,
                background: GREEN,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                scale: `${ok}`,
                boxShadow: `0 0 30px ${GREEN}`,
              }}
            >
              <CheckIcon size={40} />
            </div>
          </div>
          {/* the screen: 16:9 on the laptop, 9:16 on the phone */}
          <div
            style={{
              position: "absolute",
              left: scrX,
              top: scrY,
              width: scrW,
              height: scrH,
              borderRadius: interpolate(m, [0, 1], [14, 44]),
              overflow: "hidden",
              background: "#0a0b11",
              boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
            }}
          >
            {/* the video's own dark backdrop with its red glow, out to the landscape edges */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "radial-gradient(ellipse 45% 70% at 50% 58%, #3a1620 0%, #14090e 55%, #08090e 100%)",
              }}
            />
            <Img
              src={FRAMES[0]}
              style={{
                position: "absolute",
                left: (scrW - imgW) / 2,
                top: imgY,
                width: imgW,
                height: imgH,
                // feathered sides on the laptop so the frame melts into the wide backdrop
                maskImage: `linear-gradient(90deg, transparent 0%, #000 ${12 * (1 - m)}%, #000 ${100 - 12 * (1 - m)}%, transparent 100%)`,
              }}
            />
            <Zones w={scrW} h={scrH} top={top} right={right} hotTop={hot} hotRight={hot} />
          </div>
        </div>
        {/* the laptop's base */}
        <div
          style={{
            position: "absolute",
            left: CX - 385,
            top: cy + h / 2 + 4,
            width: 770,
            height: 26,
            borderRadius: "6px 6px 20px 20px",
            background: "linear-gradient(180deg, rgba(255,255,255,0.22), rgba(255,255,255,0.06))",
            opacity: 1 - prog(frame, phoneAt, 8),
            scale: `${1 - m * 0.4} 1`,
            boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
          }}
        />
      </Camera>
    </AbsoluteFill>
  );
}
