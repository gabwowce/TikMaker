import { Moment, QuoteCard, Wordmark } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "A real user's words (Ieva, 25): 'I use it every Sunday morning instead of scrolling.' – the Reflect wordmark under it.";

export default function Scene11(p: CodeSceneProps) {
  return (
    <Moment p={p} leave={false} keepOut>
      <div style={{ position: "absolute", left: 130, top: 330, width: 770 }}>
        <QuoteCard quote="I use it every Sunday morning instead of scrolling." name="Ieva, 25" at={2} />
      </div>
      <div style={{ position: "absolute", left: 130, top: 1010, width: 770, display: "flex", justifyContent: "center" }}>
        <Wordmark at={18} size={110} />
      </div>
    </Moment>
  );
}
