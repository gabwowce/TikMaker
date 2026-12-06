import { Eyebrow, Journal, Moment, onWord } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "'next time you feel it' – a journal page writes 'Who does this remind me of?' and starts an answer line.";

export default function Scene10(p: CodeSceneProps) {
  return (
    <Moment p={p}>
      <div style={{ position: "absolute", left: 130, top: 300, width: 770, display: "flex", justifyContent: "center" }}>
        <Eyebrow text="next time you feel it" at={2} />
      </div>
      <div style={{ position: "absolute", left: 515 - 350, top: 430 }}>
        <Journal prompt="ask yourself" text={"Who does this\nremind me of?\n\n→ "} at={onWord(p, "question", 20)} speed={0.7} />
      </div>
    </Moment>
  );
}
