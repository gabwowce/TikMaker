import { agentRun, type AgentRun } from "../../src/agent/run/run.js";
import { readAll, readJson, slugify, writeOne } from "../db.js";

// Agent runs live in db/agent-runs/<id>.json, one file per run, the same way
// projects live in db/projects/. Every change is written straight away, so a
// run survives closing the editor or restarting the server (NFR-06).
const FOLDER = "agent-runs";

export async function saveRun(run: AgentRun): Promise<void> {
  await writeOne(FOLDER, run.id, run);
}

// undefined = no such run, or a file that no longer matches the schema.
export async function getRun(id: string): Promise<AgentRun | undefined> {
  const data = await readJson(`${FOLDER}/${slugify(id)}.json`, undefined);
  const parsed = agentRun.safeParse(data);
  return parsed.success ? parsed.data : undefined;
}

// Every run on disk (files that no longer match the schema are skipped).
export async function allRuns(): Promise<AgentRun[]> {
  return (await readAll(FOLDER)).flatMap((data) => {
    const parsed = agentRun.safeParse(data);
    return parsed.success ? [parsed.data] : [];
  });
}

// One project's runs, newest first: the AI panel's history for the open project.
export async function listRuns(projectId: string): Promise<AgentRun[]> {
  const runs = (await allRuns()).filter((run) => run.projectId === projectId);
  return runs.sort((a, b) => b.createdAt - a.createdAt);
}

// Every project the agent has worked on – also by runs saved in an older
// format, so only the project id is read.
export async function projectIdsWithRuns(): Promise<string[]> {
  const ids = (await readAll(FOLDER)).flatMap((data) => {
    const id = (data as { projectId?: unknown }).projectId;
    return typeof id === "string" ? [id] : [];
  });
  return [...new Set(ids)];
}
