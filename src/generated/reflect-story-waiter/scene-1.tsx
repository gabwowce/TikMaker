import { Line, Moment, onWord } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "Hook alone on frame 0: 'why can't you *stop thinking about him?*'; on 'months': 'even months later?'.";

export default function Scene1(p: CodeSceneProps) {
  return (
    <Moment p={p} phrase="why can't you *stop thinking about him?*" at={-30} enter={false} size={116} y={760}>
      <div style={{ position: "absolute", left: 130, top: 1000, width: 770, display: "flex", justifyContent: "center" }}>
        <Line text="even *months* later?" at={onWord(p, "months", 50)} gap={3} size={72} width={770} />
      </div>
    </Moment>
  );
}
