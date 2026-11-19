import { Button, Fieldset, TextInput, Tooltip } from "@mantine/core";
import { useEffect, useState } from "react";
import { getLogo } from "../../registries/logoRegistry";
import { getProp } from "../../registries/propRegistry";
import type { Scene } from "../../schema/scene";
import type { VisualConfig } from "../../schema/visual";
import { describeSlots, type SlotInfo } from "../../video/brand/fields";
import { loadCodeScene } from "../../video/code/loadCodeScene";
import { sceneParams } from "../../video/code/params";
import type { CodeSceneModule } from "../../video/code/types";
import { useAgentRun, useUndoScene } from "../../api/agent";
import { useSaveVisual } from "../../api/visuals";
import { forgetCodeScene } from "../../video/code/loadCodeScene";
import { useProjectStore } from "../state/projectStore";
import { AssetSelect } from "./AssetSelect";

// A code scene in the Inspector: what it shows, its version, and the slots
// for the creator's own photos and recordings (the only things filled in by
// hand). Everything else in the picture is changed by writing to the agent.
export function CodeSceneFields({ scene }: { scene: Scene }) {
  const file = scene.code?.file;
  const module = useCodeModule(file);
  const updateScene = useProjectStore((s) => s.updateScene);
  if (!file) return null;
  if (!module) return <Note>Loading {file}…</Note>;
  if (module instanceof Error) return <Note>{module.message}</Note>;
  const slots = describeSlots(module.schema);
  const values = sceneParams(module, scene.code?.params);
  const set = (key: string, value: string) =>
    updateScene(scene.id, {
      code: { file, params: { ...scene.code?.params, [key]: value } },
    });
  return (
    <Fieldset legend="Picture (code)">
      <CodeVersions scene={scene} file={file} />
      {slots.length ? (
        <div className="flex flex-col gap-3 mb-3">
          {slots.map((info) => (
            <SlotInput
              key={info.key}
              info={info}
              value={String(values[info.key] ?? "")}
              onChange={(value) => set(info.key, value)}
            />
          ))}
        </div>
      ) : null}
      <SaveAsVisual scene={scene} description={module.description} />
    </Fieldset>
  );
}

// A photo or recording slot: what to find or record, and the file.
function SlotInput({
  info,
  value,
  onChange,
}: {
  info: SlotInfo;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <div className="text-[13px] font-medium mb-1">
        {info.kind === "photo" ? "▣ " : "● "}
        {info.label}
      </div>
      {info.hint ? (
        <div className="text-[11px] text-editor-muted mb-1.5">
          {info.kind === "photo" ? "Find: " : "Record: "}
          {info.hint}
        </div>
      ) : null}
      <AssetSelect
        allowNone
        value={slotVisual(info.kind, value)}
        onChange={(visual) => onChange(visualSrc(visual))}
      />
    </div>
  );
}

// A slot's file as the picture AssetSelect shows, and back.
function slotVisual(kind: string, src: string): VisualConfig | undefined {
  if (!src) return undefined;
  return kind === "recording"
    ? { type: "recording", src, frame: "browser", fit: "cover", playbackRate: 1 }
    : { type: "image", src };
}
export function visualSrc(visual: VisualConfig | undefined): string {
  if (!visual) return "";
  if ("src" in visual && typeof visual.src === "string") return visual.src;
  if (visual.type === "prop") return getProp(visual.asset)?.src ?? "";
  if (visual.type === "logo") return getLogo(visual.logo)?.src ?? "";
  return "";
}

// "Save as my visual": the scene's code, a frame of it and what it shows go
// into the channel's visuals (Visuals tab); the agent sees them next time.
function SaveAsVisual({ scene, description }: { scene: Scene; description?: string }) {
  const project = useProjectStore((s) => s.project);
  const save = useSaveVisual();
  const [title, setTitle] = useState("");
  const [open, setOpen] = useState(false);
  if (!open)
    return (
      <div className="flex items-center gap-2">
        <Button size="compact-xs" variant="default" onClick={() => setOpen(true)}>
          ☆ Save as my visual
        </Button>
        <Tooltip
          multiline
          w={260}
          withArrow
          label={
            <>
              {description ? <div className="mb-1">{description}</div> : null}
              <div className="opacity-70">To change it, select the scene and write to the agent.</div>
            </>
          }
        >
          <span className="text-[13px] text-editor-muted cursor-help select-none">ⓘ</span>
        </Tooltip>
        {save.isSuccess ? (
          <span className="text-[11px] text-green-400">
            Saved – see Visuals › My visuals
          </span>
        ) : null}
      </div>
    );
  return (
    <div className="mt-3 flex flex-col gap-1.5">
      <TextInput
        size="xs"
        label="Name of the visual"
        placeholder="e.g. Fuel gauge draining"
        value={title}
        onChange={(e) => setTitle(e.currentTarget.value)}
      />
      <div className="flex gap-1.5">
        <Button
          size="compact-xs"
          disabled={title.trim().length < 2}
          loading={save.isPending}
          onClick={() =>
            save.mutate(
              {
                workspaceId: project.workspaceId ?? "dev",
                project,
                sceneId: scene.id,
                title: title.trim(),
                ...(description ? { description } : {}),
              },
              {
                onSuccess: () => {
                  setOpen(false);
                  setTitle("");
                },
              },
            )
          }
        >
          Save
        </Button>
        <Button size="compact-xs" variant="subtle" onClick={() => setOpen(false)}>
          Cancel
        </Button>
      </div>
      {save.error ? (
        <span className="text-[11px] text-[#ff8a65]">{save.error.message}</span>
      ) : null}
      <span className="text-[11px] text-editor-muted">
        The code, a frame and its description are kept for the channel; the
        agent can use it in later videos.
      </span>
    </div>
  );
}

// The scene's version and Undo: the agent keeps every earlier version of
// the code it rewrote (a message, the review); Undo puts the one before back.
// Only for a scene of the agent's run ("scene-<run>-<n>").
function CodeVersions({ scene, file }: { scene: Scene; file: string }) {
  const match = /^scene-(.+)-(\d+)$/.exec(scene.id);
  const runId = match?.[1];
  const n = match ? Number(match[2]) - 1 : -1;
  const { data: run } = useAgentRun(runId);
  const undo = useUndoScene();
  const applyScene = useProjectStore((s) => s.applyAgentSceneEdit);
  const code = run?.code?.scenes[n];
  if (!run || !code) return null;
  const back = (code.history ?? []).filter((h) => h.version < code.version).pop();
  // nothing to go back to: no line at all (a bare "Version 1" is noise)
  if (!back) return null;
  return (
    <div className="flex flex-col items-start gap-1.5 mb-3 text-[12px]">
      <span className="text-editor-muted">
        Version {code.version}
        {code.history?.length
          ? ` · changed: ${code.history[code.history.length - 1].changedBy ?? "by the agent"}`
          : ""}
      </span>
      {back ? (
        <Button
          size="compact-xs"
          variant="default"
          loading={undo.isPending}
          onClick={() =>
            undo.mutate(
              { runId: run.id, sceneIndex: n },
              {
                onSuccess: (next) => {
                  forgetCodeScene(file);
                  applyScene(next, n);
                },
              },
            )
          }
        >
          Undo → v{back.version}
        </Button>
      ) : null}
      {undo.error ? (
        <span className="text-[#ff8a65]">{undo.error.message}</span>
      ) : null}
    </div>
  );
}

function useCodeModule(file: string | undefined) {
  const [module, setModule] = useState<CodeSceneModule | Error>();
  useEffect(() => {
    setModule(undefined);
    if (!file) return;
    let live = true;
    void loadCodeScene(file).then((result) => live && setModule(result));
    return () => {
      live = false;
    };
  }, [file]);
  return module;
}

function Note({ children }: { children: React.ReactNode }) {
  return <div className="text-[12px] text-editor-muted">{children}</div>;
}
