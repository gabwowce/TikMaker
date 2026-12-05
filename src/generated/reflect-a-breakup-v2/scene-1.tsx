import { z } from "zod";
import { field } from "../../video/brand/kit";
import { CardBack, FaceSlot, Line, ReflectScene, useVideoFrame } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "Hook on frame 0: 'can't stop thinking about him?' over one floating card back – or over the creator's face once their clip is added.";

export const schema = z.object({
  face: field.recording("Your face (optional)", "Selfie camera, you looking into the lens, saying: 'If you can't stop thinking about him, ask yourself these three questions.' Soft warm light, 4–5 s."),
});

export default function Scene1(p: CodeSceneProps<z.infer<typeof schema>>) {
  return (
    <ReflectScene durationInFrames={p.durationInFrames} startFrame={p.startFrame} enter={false}>
      <FaceSlot src={p.params.face} fallback={<FloatingBack />} />
      <div style={{ position: "absolute", left: 130, top: 300, width: 770, display: "flex", justifyContent: "center" }}>
        <Line text="can't stop *thinking about him?*" at={-30} gap={2} size={112} width={770} />
      </div>
    </ReflectScene>
  );
}

function FloatingBack() {
  const frame = useVideoFrame();
  const width = 320;
  return (
    <div
      style={{
        position: "absolute",
        left: 515 - width / 2,
        top: 700 + Math.sin(frame / 16) * 10,
        transform: `rotate(${-4 + Math.sin(frame / 30) * 1.5}deg)`,
        filter: "drop-shadow(0 0 50px rgba(209,160,79,0.35))",
      }}
    >
      <CardBack width={width} />
    </div>
  );
}
