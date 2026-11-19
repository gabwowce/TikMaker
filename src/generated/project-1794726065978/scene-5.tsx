import { AbsoluteFill, useCurrentFrame } from "remotion";
import { MONO, useBrand, wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";
import { EditorCard, Stage, typed } from "./shared";

export const description =
  "Inside settings.json three allow entries type themselves in line by line: Bash(npm test:*), Bash(git status), Edit(src/**)";

export default function Scene5({ words, durationInFrames }: CodeSceneProps) {
  const frame = useCurrentFrame();
  const c = useBrand();

  const entries = [
    { text: '"Bash(npm test:*)",', at: 0 },
    { text: '"Bash(git status)",', at: wordFrame(words, "bash", 28, 1) - 2 },
    { text: '"Edit(src/**)"', at: wordFrame(words, "edit", 56) - 2 },
  ];
  const blink = Math.floor(frame / 14) % 2 === 0;

  return (
    <AbsoluteFill>
      <Stage frame={frame} duration={durationInFrames}>
        <EditorCard>
          <div
            style={{
              position: "absolute",
              left: 44,
              right: 44,
              top: 60,
              fontFamily: MONO,
              fontWeight: 700,
              display: "flex",
              flexDirection: "column",
              gap: 34,
            }}
          >
            <div style={{ fontSize: 56, color: c.textSoft, whiteSpace: "nowrap", marginLeft: 30 }}>"allow": [</div>
            {entries.map((e, i) => {
              if (frame < e.at) return <div key={i} style={{ height: 72 }} />;
              const next = entries[i + 1];
              const active = !next || frame < next.at;
              const t = typed(e.text, frame, e.at, 0.9);
              const done = t.length === e.text.length;
              return (
                <div
                  key={i}
                  style={{
                    height: 72,
                    display: "flex",
                    alignItems: "center",
                    marginLeft: 70,
                    fontSize: 50,
                    whiteSpace: "nowrap",
                    color: active ? c.accent : c.text,
                    opacity: active ? 1 : 0.75,
                  }}
                >
                  {t}
                  {active && (!done || blink) ? (
                    <div style={{ width: 28, height: 58, marginLeft: 6, borderRadius: 4, background: c.accent }} />
                  ) : null}
                </div>
              );
            })}
            <div style={{ fontSize: 56, color: c.textSoft, marginLeft: 30 }}>]</div>
          </div>
        </EditorCard>
      </Stage>
    </AbsoluteFill>
  );
}
