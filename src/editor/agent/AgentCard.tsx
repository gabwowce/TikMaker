import { UnstyledButton } from "@mantine/core";
import { useState, type ReactNode } from "react";
import { parseAgentText } from "./agentText";

// The one shape every card of the agent's conversation shares: a small
// header line (what this is, plus an action on the right) and a body. Keeping
// it in one place is what makes the panel read as one list of steps instead of
// differently styled boxes.
export function AgentCard({
  label,
  done = false,
  action,
  tone = "default",
  children,
}: {
  label: ReactNode;
  done?: boolean;
  action?: ReactNode;
  tone?: "default" | "warn";
  children?: ReactNode;
}) {
  const border = tone === "warn" ? "border-amber-500/50" : "border-editor-border";
  return (
    <div
      className={`flex flex-col gap-2 rounded-xl border border-solid ${border} bg-editor-panel p-3`}
    >
      <div className="flex min-h-5 items-center justify-between gap-2">
        <span className="text-[11px] font-semibold tracking-wide text-editor-muted uppercase">
          {done ? <span className="mr-1 text-green-400">✓</span> : null}
          {label}
        </span>
        {action}
      </div>
      {children}
    </div>
  );
}

// Secondary detail (why, the AI call's log): one quiet line that opens.
export function Details({ label, children }: { label: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col gap-1.5">
      <UnstyledButton
        onClick={() => setOpen(!open)}
        className="self-start text-[11px] text-editor-muted hover:text-editor-text"
      >
        {open ? "▾" : "▸"} {label}
      </UnstyledButton>
      {open ? <div className="flex flex-col gap-1.5 pl-3 text-xs">{children}</div> : null}
    </div>
  );
}

// Points as a list when there are several, as a sentence when there is one.
export function Points({ items, className = "" }: { items: string[]; className?: string }) {
  if (items.length === 1) return <p className={`m-0 leading-snug ${className}`}>{items[0]}</p>;
  return (
    <ul className={`m-0 flex flex-col gap-1 pl-4 leading-snug ${className}`}>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

// An agent's plain-text message, structured (agentText.ts).
export function AgentTextView({ text }: { text: string }) {
  const parsed = parseAgentText(text);
  if (parsed.kind === "value")
    return (
      <div className="flex flex-col gap-2">
        <span className="text-sm font-semibold text-amber-300">
          Idea check: {parsed.title}
        </span>
        <Points items={parsed.items} className="text-xs text-editor-text" />
        {parsed.tip ? (
          <div className="rounded-lg bg-editor-panel-raised p-2 text-xs text-editor-text">
            <span className="mb-0.5 block text-[11px] font-semibold text-editor-muted">
              Stronger angle
            </span>
            {parsed.tip}
          </div>
        ) : null}
      </div>
    );
  return (
    <div className="flex flex-col gap-1">
      {parsed.title ? (
        <span className="text-xs font-semibold text-editor-text">{parsed.title}</span>
      ) : null}
      <Points items={parsed.items} className="text-xs whitespace-pre-line text-editor-text" />
    </div>
  );
}

// "What I assumed" is background, not news: one quiet line that opens to the
// list, without a card around it.
export function AssumedNote({ text }: { text: string }) {
  const parsed = parseAgentText(text);
  return (
    <div className="px-1">
      <Details label={`Assumed · ${parsed.title ?? ""} (${parsed.items.length})`}>
        <Points items={parsed.items} className="text-editor-text" />
      </Details>
    </div>
  );
}

export function isAssumedText(text: string): boolean {
  return parseAgentText(text).kind === "assumed";
}
