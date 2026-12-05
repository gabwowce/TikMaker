import { Moment, QuoteCard, Wordmark } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "A real user's words (Laura, 31): 'It's the first tarot app that doesn't feel like it's trying to sell me something mystical.' – the Reflect wordmark.";

export default function Scene10(p: CodeSceneProps) {
  return (
    <Moment p={p} leave={false} keepOut>
      <div style={{ position: "absolute", left: 130, top: 300, width: 770 }}>
        <QuoteCard quote="It's the first tarot app that doesn't feel like it's trying to sell me something mystical." name="Laura, 31" at={2} />
      </div>
      <div style={{ position: "absolute", left: 130, top: 1060, width: 770, display: "flex", justifyContent: "center" }}>
        <Wordmark at={18} size={110} />
      </div>
    </Moment>
  );
}
