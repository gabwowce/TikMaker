import { Eyebrow, Journal, Moment, onWord } from "../../video/brand/reflect";
import { FIRST, JOURNAL_PROMPT } from "./shared";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "'try this tonight' – a journal page writes: what I'm still waiting for him to say… 'I'm sorry. You mattered.'";


export default function Scene8(p: CodeSceneProps) {
  return (
    <Moment
      p={p}
      keepOut
      stay={
        <>
      <div style={{ position: "absolute", left: 130, top: 300, width: 770, display: "flex", justifyContent: "center" }}>
        <Eyebrow text="try this tonight" at={2} />
      </div>
      <div style={{ position: "absolute", left: 515 - 350, top: 430 }}>
        <Journal prompt={JOURNAL_PROMPT} text={FIRST} at={onWord(p, "write", 30)} speed={0.8} />
      </div>
        </>
      }
    />
  );
}
