import { Button } from "@mantine/core";
import type { ScriptInRun } from "../../agent/run/3-script";
import type { AgentRun } from "../../agent/run/run";
import { useApproveScript } from "../../api/agent";
import { AgentCard, Details } from "./AgentCard";
import { StepLog } from "./StepLog";
import { WorkingLine } from "./WorkingLine";

// 3 Script in the conversation: while the model writes, one line; then the
// scenes to read, what the check still found, and "Approve". To have it
// written again the user writes a message below (ChatInput) – a message
// never approves, the button is the only way. Once approved, one line.
export function ScriptCard({ run }: { run: AgentRun }) {
  const approve = useApproveScript();
  const step = [...run.steps].reverse().find((s) => s.name === "writeScript");
  const script = run.script;

  // Approved: one line, and the script stays readable one click away.
  if (script?.approved) {
    return (
      <AgentCard done label={`Script · ${script.scenes.length} scenes · approved`}>
        <Details label="Read the script">
          <SceneList scenes={script.scenes} />
          {step ? <StepLog step={step} /> : null}
        </Details>
      </AgentCard>
    );
  }

  // Being written – the first time, or again after a comment.
  const answered = Boolean(script?.comment);
  if (run.status === "writing_script" || answered) {
    return (
      <WorkingLine run={run}>
        {answered || script ? "Rewriting the script…" : "Writing the script…"}
      </WorkingLine>
    );
  }
  if (run.status !== "awaiting_approval" || !script) return null;

  return (
    <AgentCard label={`Script · ${script.scenes.length} scenes · read and approve`}>
      {/* The story check (prompts/checkStory.ts): what a viewer would take
          away from it – a quick way to see whether it says what you meant. */}
      {script.story ? (
        <div className="rounded-lg bg-editor-panel-raised p-2 text-xs leading-snug text-editor-text">
          <span className="mb-0.5 block text-[11px] font-semibold text-editor-muted">
            A viewer would say
          </span>
          “{script.story.summary}”
        </div>
      ) : null}
      {script.problems.length ? (
        <div className="rounded-lg border border-solid border-amber-500/50 p-2 text-xs text-amber-300">
          <span className="mb-1 block text-[11px] font-semibold">Still to look at</span>
          <ul className="m-0 flex flex-col gap-1 pl-4 leading-snug">
            {script.problems.map((problem, index) => (
              <li key={index}>
                {problem.sceneIndex === undefined ? "" : `Scene ${problem.sceneIndex + 1}: `}
                {problem.message}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      <SceneList scenes={script.scenes} />
      <div className="flex items-center gap-2 pt-1">
        <Button
          size="xs"
          loading={approve.isPending}
          onClick={() => approve.mutate({ runId: run.id })}
        >
          Approve
        </Button>
        <span className="text-[11px] text-editor-muted">or write below what to change</span>
      </div>
      {step ? <StepLog step={step} /> : null}
      {approve.error ? (
        <span className="text-xs text-red-400">{approve.error.message}</span>
      ) : null}
    </AgentCard>
  );
}

type ScriptScene = ScriptInRun["scenes"][number];

// The script as a numbered list down one line, so it reads top to bottom
// like a storyboard: what is on screen first (big), what is said under it,
// and what is shown last and quiet. The AI decides where the user's own
// recording goes; to change that, the user says so in a message.
function SceneList({ scenes }: { scenes: ScriptScene[] }) {
  return (
    <ol className="m-0 flex list-none flex-col p-0">
      {scenes.map((scene, index) => (
        <li key={index} className="relative flex gap-2.5 pb-3 last:pb-0">
          {index < scenes.length - 1 ? (
            <span className="absolute top-6 bottom-0 left-[11px] w-px bg-editor-border" />
          ) : null}
          <span className="relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full bg-editor-panel-raised text-[11px] font-semibold text-editor-text">
            {index + 1}
          </span>
          <div className="flex min-w-0 flex-col gap-1 pt-0.5">
            <span className="flex flex-wrap items-center gap-1.5 text-[10px] font-semibold tracking-wide text-editor-muted uppercase">
              {scene.role}
              {scene.needsRecording ? (
                <span className="rounded-full bg-editor-accent/20 px-1.5 py-px text-editor-accent normal-case">
                  🎥 your recording
                </span>
              ) : null}
            </span>
            <span className="text-sm leading-snug font-semibold text-editor-text">
              {scene.onScreen}
            </span>
            <span className="text-xs leading-snug text-editor-text/80">
              🎙 {scene.voiceover}
            </span>
            <span className="text-[11px] leading-snug text-editor-muted">
              ▣ {scene.visual}
            </span>
          </div>
        </li>
      ))}
    </ol>
  );
}
