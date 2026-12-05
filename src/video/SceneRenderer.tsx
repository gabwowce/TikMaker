import { Fragment, type ReactNode } from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { getSceneDefinition } from "../registries/sceneRegistry";
import type { VideoProject } from "../schema/project";
import type { Scene, TransitionPreset } from "../schema/scene";
import {
  computeSceneTimings,
  projectDurationInFrames,
} from "../utils/duration";
import { sceneWords } from "../utils/sceneWords";
import { CodeScene } from "./code/CodeScene";
import type { SceneWord } from "./code/types";
import {
  hoistedOwnership,
  resolveHoistedLinkGroups,
} from "../utils/visualLinks";
import { Background } from "./backgrounds";
import { resolveTextZone, textZoneJustify } from "./layout/layoutPresets";
import {
  exitTransitionStyle,
  isOverlappingTransition,
  overlapFrames,
  transitionStyle,
} from "./motion/transitions";
import { sceneStartDelay, staggerDelay } from "./scenes/EnterOnCue";
import { BlockLayer } from "./typography/BlockLayer";
import { LinkedVisual } from "./typography/LinkedVisual";
import { RichHeadline } from "./typography/RichHeadline";
import { splitSpan } from "./typography/splitAnimate";
import { VisualsLayer } from "./typography/VisualsLayer";
type TransitionedSceneProps = {
  scene: Scene;
  durationInFrames: number;
  durationSeconds: number;
  fps: number;
  hoistedLayerIds?: Set<string>;
  contentOverride?: Scene["content"];
  // A code scene's own picture, drawn under its ordinary layers.
  code?: { index: number; words: SceneWord[]; startFrame: number };
};
function TransitionedScene({
  scene,
  durationInFrames,
  durationSeconds,
  fps,
  hoistedLayerIds,
  contentOverride,
  code,
}: TransitionedSceneProps) {
  const frameInScene = useCurrentFrame();
  const style = transitionStyle(scene.motion?.transition, {
    frameInScene,
    durationInFrames,
    fps,
  });
  const Component = getSceneDefinition(scene.type).component;
  // A blend fades the whole scene in, its background too: the last scene
  // stays under it, so nothing opaque may cover it before the fade.
  const blend = scene.motion?.transition === "blend";
  return (
    <AbsoluteFill style={blend ? style : undefined}>
      <Background id={scene.background} />

      <AbsoluteFill style={blend ? undefined : style}>
        {code ? (
          <CodeScene
            scene={scene}
            index={code.index}
            durationInFrames={durationInFrames}
            words={code.words}
            startFrame={code.startFrame}
          />
        ) : null}
        <Component
          {...scene}
          content={
            contentOverride ??
            (hoistedLayerIds?.size
              ? {
                  ...scene.content,
                  visuals: scene.content.visuals?.filter(
                    (v) => !hoistedLayerIds.has(v.id),
                  ),
                }
              : scene.content)
          }
          durationSeconds={durationSeconds}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
type SceneRendererProps = {
  project: VideoProject;
};
export function SceneRenderer({ project }: SceneRendererProps) {
  const timings = computeSceneTimings(project);
  const total = projectDurationInFrames(project);
  const linkGroups = resolveHoistedLinkGroups(timings);
  const hoisted = hoistedOwnership(linkGroups);
  const baseContent = new Map<string, Scene["content"]>();
  const overflow: ReactNode[] = [];
  for (const timing of timings) {
    const { scene, from, durationInFrames } = timing;
    const hoistedIds = hoisted.get(scene.id) ?? new Set<string>();
    let automatic = sceneStartDelay(scene.motion);
    const resolvedLines = (scene.content.richHeadline ?? []).map((line) => {
      const delay = line.delay ?? automatic;
      automatic +=
        splitSpan(
          line.text,
          line.splitBy ?? "word",
          line.splitDuration,
          line.entranceDuration,
        ) + staggerDelay(1, scene.motion?.stagger);
      return { ...line, delay };
    });
    const hasOverflowLines = resolvedLines.some(
      (line) => (line.exitAt ?? durationInFrames) > durationInFrames,
    );
    const overflowLines = hasOverflowLines ? resolvedLines : [];
    const overflowBlocks = (scene.content.blocks ?? []).filter(
      (block) => (block.exitAt ?? durationInFrames) > durationInFrames,
    );
    const hasOverflowItems = (scene.content.items ?? []).some(
      (item) => (item.exitAt ?? durationInFrames) > durationInFrames,
    );
    const overflowVisuals = (scene.content.visuals ?? [])
      .map((visual) => {
        const effectiveExit =
          visual.visual.type === "checklist"
            ? Math.max(
                visual.exitAt ?? durationInFrames,
                ...visual.visual.items.map(
                  (item) => item.exitAt ?? visual.exitAt ?? durationInFrames,
                ),
              )
            : (visual.exitAt ?? durationInFrames);
        return effectiveExit === visual.exitAt
          ? visual
          : { ...visual, exitAt: effectiveExit };
      })
      .filter(
        (visual) =>
          !hoistedIds.has(visual.id) &&
          (visual.exitAt ?? durationInFrames) > durationInFrames,
      );
    const overflowLineSet = new Set(overflowLines);
    const overflowBlockIds = new Set(overflowBlocks.map((block) => block.id));
    const overflowVisualIds = new Set(
      overflowVisuals.map((visual) => visual.id),
    );
    baseContent.set(scene.id, {
      ...scene.content,
      richHeadline: resolvedLines.filter((line) => !overflowLineSet.has(line)),
      blocks: scene.content.blocks?.filter(
        (block) => !overflowBlockIds.has(block.id),
      ),
      visuals: scene.content.visuals?.filter(
        (visual) =>
          !hoistedIds.has(visual.id) && !overflowVisualIds.has(visual.id),
      ),
      items: hasOverflowItems ? [] : scene.content.items,
    });
    if (overflowLines.length) {
      const end = Math.max(
        durationInFrames,
        ...overflowLines.map((line) => line.exitAt ?? durationInFrames),
      );
      overflow.push(
        <Sequence
          key={`overflow-lines-${scene.id}`}
          from={from}
          durationInFrames={end}
          name={`overflow:${scene.id}:text`}
        >
          <AbsoluteFill
            className="pl-[130px] pr-[130px] pt-[220px] pb-[500px] flex flex-col items-center"
            style={{
              justifyContent:
                textZoneJustify[resolveTextZone(scene.layout, "center")],
            }}
          >
            <RichHeadline
              lines={overflowLines}
              stagger={scene.motion?.stagger}
              baseDelay={sceneStartDelay(scene.motion)}
              motion={scene.motion}
              durationSeconds={end / project.fps}
              x={scene.content.richHeadlineX}
              y={scene.content.richHeadlineY}
            />
          </AbsoluteFill>
        </Sequence>,
      );
    }
    for (const block of overflowBlocks) {
      const end = Math.max(1, block.exitAt ?? durationInFrames);
      overflow.push(
        <Sequence
          key={`overflow-block-${scene.id}-${block.id}`}
          from={from}
          durationInFrames={end}
          name={`overflow:${scene.id}:block`}
        >
          <BlockLayer
            blocks={[block]}
            baseDelay={sceneStartDelay(scene.motion)}
            durationInFrames={end}
          />
        </Sequence>,
      );
    }
    for (const visual of overflowVisuals) {
      const end = Math.max(1, visual.exitAt ?? durationInFrames);
      overflow.push(
        <Sequence
          key={`overflow-visual-${scene.id}-${visual.id}`}
          from={from}
          durationInFrames={end}
          name={`overflow:${scene.id}:visual`}
        >
          <VisualsLayer
            visuals={[visual]}
            durationSeconds={end / project.fps}
            baseDelay={sceneStartDelay(scene.motion)}
          />
        </Sequence>,
      );
    }
    if (hasOverflowItems) {
      const end = Math.max(
        durationInFrames,
        ...(scene.content.items ?? []).map(
          (item) => item.exitAt ?? durationInFrames,
        ),
      );
      const Component = getSceneDefinition(scene.type).component;
      const content: Scene["content"] = {
        ...scene.content,
        headline: undefined,
        richHeadline: [],
        blocks: [],
        visuals: [],
      };
      overflow.push(
        <Sequence
          key={`overflow-items-${scene.id}`}
          from={from}
          durationInFrames={end}
          name={`overflow:${scene.id}:items`}
        >
          <Component
            {...scene}
            content={content}
            motion={{
              ...scene.motion,
              exit: "none",
              sfx: "none",
              exitSfx: "none",
            }}
            durationSeconds={end / project.fps}
          />
        </Sequence>,
      );
    }
  }
  return (
    <>
      {timings.map(({ scene, from, durationInFrames, durationSeconds }, index) => {
        const draw = () => (
          <TransitionedScene
            scene={scene}
            durationInFrames={durationInFrames}
            durationSeconds={durationSeconds}
            fps={project.fps}
            hoistedLayerIds={hoisted.get(scene.id)}
            contentOverride={baseContent.get(scene.id)}
            code={
              scene.type === "code"
                ? {
                    index,
                    startFrame: from,
                    words: sceneWords(
                      project,
                      { from, durationInFrames, vo: scene.vo },
                      total,
                    ),
                  }
                : undefined
            }
          />
        );
        // The next scene comes in with a move: this one stays under it for
        // the move's frames and goes out the other way, so both are on
        // screen during the change instead of a cut.
        const next = timings[index + 1];
        const leaving = next?.scene.motion?.transition;
        return (
          <Fragment key={scene.id}>
            <Sequence
              from={from}
              durationInFrames={durationInFrames}
              name={scene.id}
            >
              {draw()}
            </Sequence>
            {next && isOverlappingTransition(leaving) ? (
              <Sequence
                from={next.from}
                durationInFrames={overlapFrames(leaving)}
                name={`${scene.id}:leaving`}
              >
                <Leaving preset={leaving}>
                  <Sequence from={-durationInFrames}>{draw()}</Sequence>
                </Leaving>
              </Sequence>
            ) : null}
          </Fragment>
        );
      })}

      {overflow}

      {linkGroups.map((group) => (
        <Sequence
          key={`link-${group.groupId}-${group.from}`}
          from={group.from}
          durationInFrames={group.durationInFrames}
          name={`link:${group.groupId}`}
        >
          <LinkedVisual group={group} />
        </Sequence>
      ))}
    </>
  );
}

// The leaving scene's half of a transition.
function Leaving({
  preset,
  children,
}: {
  preset: TransitionPreset | undefined;
  children: ReactNode;
}) {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={exitTransitionStyle(preset, frame)}>
      {children}
    </AbsoluteFill>
  );
}
