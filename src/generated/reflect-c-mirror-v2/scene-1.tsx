import { z } from "zod";
import { field } from "../../video/brand/kit";
import { FaceSlot, Line, ReflectScene } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { Fan } from "./shared";

export const description = "Hook on frame 0: 'use tarot as a *mirror*' over a fan of seven card backs (or over the creator's face once added).";

export const schema = z.object({
  face: field.recording("Your face (optional)", "Selfie camera, looking into the lens: 'Tarot isn't for predicting your future. Here's how to use it as a mirror.' Soft warm light, 4 s."),
});

export default function Scene1(p: CodeSceneProps<z.infer<typeof schema>>) {
  const face = p.params.face;
  return (
    <ReflectScene durationInFrames={p.durationInFrames} startFrame={p.startFrame} enter={false} keepIn keepOut={!face} stay={face ? undefined : <Fan enterAt={-40} />}>
      <FaceSlot src={face} fallback={null} />
      <div style={{ position: "absolute", left: 130, top: 300, width: 770, display: "flex", justifyContent: "center" }}>
        <Line text="use tarot as a *mirror*, not a prediction" at={-30} gap={2} size={104} width={770} />
      </div>
    </ReflectScene>
  );
}
