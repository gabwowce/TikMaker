import { Eyebrow, Journal, Moment, onWord } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { FIRST, JOURNAL_PROMPT } from "./shared";

export const description = "The same page; a new line writes itself: '→ I can say it to myself.'";

const SECOND = "\n\n→ say it to yourself.";

export default function Scene9(p: CodeSceneProps) {
  return (
    <Moment
      p={p}
      keepIn
      stay={
        <>
      <div style={{ position: "absolute", left: 130, top: 300, width: 770, display: "flex", justifyContent: "center" }}>
        <Eyebrow text="try this tonight" at={-30} />
      </div>
      <div style={{ position: "absolute", left: 515 - 350, top: 430 }}>
        <Journal prompt={JOURNAL_PROMPT} text={FIRST + SECOND} from={FIRST.length} at={onWord(p, "say", 4)} speed={1.1} />
      </div>
        </>
      }
    />
  );
}
