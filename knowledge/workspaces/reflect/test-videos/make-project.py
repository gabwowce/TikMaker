#!/usr/bin/env python3
# Turns a test-video spec (knowledge/workspaces/reflect/test-videos/<x>.json) into
# db/projects/<id>.json: one code scene per beat (src/generated/<folder>/scene-N.tsx),
# its length, transition and sounds; no voiceover, captions off.
# Run from the repo root: python3 knowledge/workspaces/reflect/test-videos/make-project.py knowledge/workspaces/reflect/test-videos/c-mirror.json
import json, sys
# make-project.py <spec.json> -> db/projects/<id>.json
spec = json.load(open(sys.argv[1]))
fps = 30
scenes, clips, frame = [], [], 0
for i, s in enumerate(spec["scenes"], 1):
    scenes.append({
        "id": f"{spec['id']}-{i}",
        "type": "code",
        "plan": {"role": s.get("role", "body"), "purpose": "On screen: " + s["text"], "visualBrief": s["brief"]},
        "background": "stage",
        "content": {},
        "stage": "full",
        "durationSeconds": s["seconds"],
        "motion": {"transition": s.get("transition", "dissolve" if i > 1 else "cut"), "entrance": "none"},
        "code": {"file": f"{spec['folder']}/scene-{i}.tsx"},
    })
    for j, (at, sfx) in enumerate(s.get("sfx", [])):
        clips.append({"id": f"sfx-{spec['id']}-{i}-{j}", "sfxId": sfx, "from": frame + int(at * fps), "volume": 0.35, "lane": 1})
    frame += round(s["seconds"] * fps)
project = {
    "id": spec["id"], "title": spec["title"], "fps": 30, "width": 1080, "height": 1920,
    "workspaceId": "reflect",
    "storyPlan": {"premise": spec["premise"]},
    "scenes": scenes, "audioClips": clips,
    "captions": {"enabled": False},
}
json.dump(project, open(f"db/projects/{spec['id']}.json", "w"), indent=2, ensure_ascii=False)
print(spec["id"], frame / fps, "s")
