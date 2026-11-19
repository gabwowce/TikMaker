import { Button, Textarea, UnstyledButton } from "@mantine/core";
import { useState } from "react";
import type { AgentRun } from "../../agent/run/run";
import { useChooseHook } from "../../api/agent";
import { AgentCard, Details } from "./AgentCard";
import { StepLog } from "./StepLog";
import { WorkingLine } from "./WorkingLine";

// 2 Angle, the opening line, in the conversation: while the model writes,
// the three it proposes to pick from (or the user's own text), and once
// picked, one line saying which.
export function HookCard({ run }: { run: AgentRun }) {
  const choose = useChooseHook();
  const [ownText, setOwnText] = useState("");
  const step = [...run.steps].reverse().find((s) => s.name === "writeHooks");

  if (run.hook) {
    return (
      <AgentCard
        done
        label={`Hook · ${run.hook.pickedBy === "agent" ? "AI suggestion" : "your own"}`}
      >
        <span className="text-sm leading-snug font-semibold text-editor-text">
          “{run.hook.text}”
        </span>
        {run.hook.firstFrame || step ? (
          <Details label="First frame">
            {run.hook.firstFrame ? (
              <span className="leading-snug text-editor-text">{run.hook.firstFrame}</span>
            ) : null}
            {step ? <StepLog step={step} /> : null}
          </Details>
        ) : null}
      </AgentCard>
    );
  }

  // Hooks written for another template ("Change") are on their way out.
  const fresh = run.hooks && run.hooksFor === run.template?.videoTemplateId;
  if (!fresh || run.status !== "awaiting_hook") {
    if (run.status !== "writing_hooks" && run.status !== "awaiting_hook")
      return null;
    return <WorkingLine run={run}>Writing hooks…</WorkingLine>;
  }

  return (
    <AgentCard label="Pick the hook – the first two seconds">
      {run.hooks!.map((hook, index) => (
        <UnstyledButton
          key={hook.text}
          disabled={choose.isPending}
          onClick={() => choose.mutate({ runId: run.id, hookIndex: index })}
          className="flex flex-col gap-1 rounded-lg border border-solid border-editor-border p-2 hover:border-editor-accent"
        >
          <span className="text-sm text-editor-text">{hook.text}</span>
          {hook.firstFrame ? (
            <span className="text-xs italic text-editor-muted">
              Shows: {hook.firstFrame}
            </span>
          ) : null}
          <span className="text-[11px] text-editor-muted">
            {hook.angle ? `${hook.angle} · ` : ""}
            {hook.formulaId ? "from a proven formula" : "the AI's own"} ·{" "}
            {hook.score}/5
          </span>
        </UnstyledButton>
      ))}
      <Textarea
        placeholder="…or write your own"
        autosize
        minRows={1}
        maxLength={150}
        value={ownText}
        onChange={(event) => setOwnText(event.currentTarget.value)}
      />
      {ownText.trim() ? (
        <Button
          size="xs"
          className="self-start"
          loading={choose.isPending}
          onClick={() => choose.mutate({ runId: run.id, text: ownText.trim() })}
        >
          Use my hook
        </Button>
      ) : null}
      {step ? <StepLog step={step} /> : null}
      {choose.error ? (
        <span className="text-xs text-red-400">{choose.error.message}</span>
      ) : null}
    </AgentCard>
  );
}
