import { z } from "zod";
import { field } from "../../video/brand/kit";
import { FaceSlot, Line, ReflectScene } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { ThreeCards } from "./shared";

export const description = "Hook on frame 0: 'choosing *the wrong people*?' over three face-down cards (or the creator's face once added).";

export const schema = z.object({
  face: field.recording("Your face (optional)", "Selfie camera, looking into the lens: 'If you keep choosing the wrong people, it's probably not bad luck.' Soft warm light, 4 s."),
});

export default function Scene1(p: CodeSceneProps<z.infer<typeof schema>>) {
  return (
    <ReflectScene durationInFrames={p.durationInFrames} startFrame={p.startFrame} enter={false} keepIn keepOut={!p.params.face} stay={p.params.face ? undefined : <ThreeCards enterAt={-40} />}>
      <FaceSlot src={p.params.face} fallback={null} />
      <div style={{ position: "absolute", left: 130, top: 300, width: 770, display: "flex", justifyContent: "center" }}>
        <Line text="always choosing *the wrong people?*" at={-30} gap={2} size={108} width={770} />
      </div>
    </ReflectScene>
  );
}
