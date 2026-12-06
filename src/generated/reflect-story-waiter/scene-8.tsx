import { Eyebrow, Journal, Moment, onWord } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "'try this tonight' – a journal page writes the ending he never gave: 'It's over. I'm allowed to stop waiting.' and a signature.";

export default function Scene8(p: CodeSceneProps) {
  return (
    <Moment p={p}>
      <div style={{ position: "absolute", left: 130, top: 300, width: 770, display: "flex", justifyContent: "center" }}>
        <Eyebrow text="try this tonight" at={2} />
      </div>
      <div style={{ position: "absolute", left: 515 - 350, top: 430 }}>
        <Journal prompt="the ending he never gave me" text={"It's over.\nI'm allowed to stop waiting.\n\n— me"} at={onWord(p, "write", 14)} speed={1.0} />
      </div>
    </Moment>
  );
}
