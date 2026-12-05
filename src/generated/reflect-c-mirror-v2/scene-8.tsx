import { Moment, QuoteCard, Wordmark } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "A real user's words (Marta, 28): 'I didn't expect to feel anything. Then the third card stopped me completely.' – the Reflect wordmark.";

export default function Scene8(p: CodeSceneProps) {
  return (
    <Moment p={p} leave={false}>
      <div style={{ position: "absolute", left: 130, top: 300, width: 770 }}>
        <QuoteCard quote="I didn't expect to feel anything. Then the third card stopped me completely." name="Marta, 28" at={2} />
      </div>
      <div style={{ position: "absolute", left: 130, top: 1060, width: 770, display: "flex", justifyContent: "center" }}>
        <Wordmark at={18} size={110} />
      </div>
    </Moment>
  );
}
