import { z } from "zod";

// The only things in a code scene the creator fills in by hand: the slots for
// their own photos and screen recordings. Everything else in the scene –
// texts, numbers, timing, layout, motion – is the agent's code, and the
// creator changes it by writing to the agent (UC03).
//
//   export const schema = z.object({
//     photo: field.photo("Burning dollar", "a dollar bill on fire, cut out"),
//     demo: field.recording("Demo", "Claude Code: type /clear, the context empties"),
//   });
//
// The Inspector shows these slots (src/editor/inspector/CodeSceneFields.tsx);
// the chosen file lives in the project (scene.code.params) and reaches the
// component as `params`.

export type SlotKind = "photo" | "recording";

// What the Inspector needs to draw one slot.
export type SlotInfo = {
  key: string;
  kind: SlotKind;
  label: string;
  // a photo: what to find; a recording: what to record
  hint: string;
};

type Meta = { kind: SlotKind; label: string; hint: string };
const meta = (m: Meta) => JSON.stringify(m);

export const field = {
  // A real picture the creator puts in: a file under public/ ("" – not yet;
  // the scene shows a place saying what to find).
  photo: (label: string, find: string) =>
    z.string().default("").describe(meta({ kind: "photo", label, hint: find })),
  // A real screen recording, the same way.
  recording: (label: string, record: string) =>
    z.string().default("").describe(meta({ kind: "recording", label, hint: record })),
};

// The photo and recording slots of a scene's schema, in order. Any other
// entry in the schema (older scenes kept their texts there) is not shown.
export function describeSlots(schema: z.ZodObject<z.ZodRawShape> | undefined): SlotInfo[] {
  if (!schema) return [];
  return Object.entries(schema.shape).flatMap(([key, type]) => {
    const own = readMeta(type.description);
    return own ? [{ key, ...own }] : [];
  });
}

function readMeta(description: string | undefined): Meta | undefined {
  if (!description?.startsWith("{")) return undefined;
  try {
    const m = JSON.parse(description) as Partial<Meta>;
    return m.kind === "photo" || m.kind === "recording"
      ? { kind: m.kind, label: m.label ?? "", hint: m.hint ?? "" }
      : undefined;
  } catch {
    return undefined;
  }
}
