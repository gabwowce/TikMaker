import { z } from "zod";
import { field } from "../../video/brand/kit";
import { Eyebrow, FaceSlot, Moment, onWord } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { Waiter } from "./shared";

export const description = "Hook on frame 0: 'can't stop *thinking about him?*' over a line-drawn waiter with a tray and a steaming cup; on 'Berlin': 'Berlin, 1920s'.";

export const schema = z.object({
  face: field.recording("Your face (optional)", "Selfie camera, you looking into the lens, saying: 'You can't stop thinking about him. A waiter in Berlin explained why.' Soft warm light, 4–5 s."),
});

export default function Scene1(p: CodeSceneProps<z.infer<typeof schema>>) {
  return (
    <Moment p={p} phrase="can't stop *thinking about him?*" at={-30} enter={false} size={104} y={330} stay={<Waiter />} keepIn>
      <FaceSlot src={p.params.face} fallback={null} />
      <div style={{ position: "absolute", left: 130, top: 520, width: 770, display: "flex", justifyContent: "center" }}>
        <Eyebrow text="Berlin, 1920s" at={onWord(p, "berlin", 50)} />
      </div>
    </Moment>
  );
}
