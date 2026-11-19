// The agent's plain-text messages read as one long line ("What I assumed
// (template): A · B · C", "Value check – a weak idea: … A stronger angle: …").
// This splits one into a title, a list and an optional tip, so the panel can
// show it as a small structured card instead of a wall of text. The server
// keeps writing plain text; only the display changes.

export type AgentTextKind = "assumed" | "value" | "plain";

export type AgentText = {
  kind: AgentTextKind;
  // "template", "a weak idea", "Self-review, round 1" – or none
  title?: string;
  items: string[];
  // "A stronger angle: …" at the end of a value check
  tip?: string;
};

const TITLE_MAX = 60;

export function parseAgentText(text: string): AgentText {
  const assumed = /^What I assumed \(([^)]+)\):\s*([\s\S]*)$/.exec(text);
  if (assumed)
    return { kind: "assumed", title: assumed[1], items: splitItems(assumed[2]) };

  const value = /^Value check – ([^:]+):\s*([\s\S]*)$/.exec(text);
  if (value) {
    const [reason, tip] = value[2].split(/\s*A stronger angle:\s*/);
    return {
      kind: "value",
      title: value[1],
      items: splitItems(reason),
      ...(tip ? { tip: tip.trim() } : {}),
    };
  }

  // "Some title: the rest" – a short title before the first colon
  const colon = text.indexOf(":");
  const head = colon > 0 ? text.slice(0, colon) : "";
  const rest = colon > 0 ? text.slice(colon + 1).trim() : "";
  if (head && head.length <= TITLE_MAX && !head.includes("\n") && rest)
    return { kind: "plain", title: head, items: splitItems(rest) };
  return { kind: "plain", items: splitItems(text) };
}

// " · " separates points; one point stays one paragraph.
function splitItems(text: string): string[] {
  return text
    .split(/\s+·\s+/)
    .map((item) => item.trim())
    .filter(Boolean);
}
