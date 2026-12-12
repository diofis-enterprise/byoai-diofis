import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import assert from "node:assert/strict";
async function connect(key) {
  const c = new Client({ name: "check", version: "1" });
  await c.connect(
    new StreamableHTTPClientTransport(new URL("http://127.0.0.1:3901/mcp"), {
      requestInit: { headers: key ? { Authorization: "Bearer " + key } : {} },
    }),
  );
  return c;
}
const pub = await connect();
console.log((await pub.listResources()).resources.map((r) => r.uri));
console.log((await pub.listPrompts()).prompts.map((r) => r.name));
assert(
  (
    await pub.getPrompt({
      name: "create_module",
      arguments: { field: "mining", outcome: "delay" },
    })
  ).messages[0].content.text.includes("module-author"),
);
assert(
  (
    await pub.getPrompt({
      name: "start_module",
      arguments: { module_name: "module-author", goal: "demo" },
    })
  ).messages.length,
);
const a = await connect("demo-a"),
  b = await connect("demo-b");
const call = async (name, args) => {
  const r = await a.callTool({ name, arguments: args });
  assert(!r.isError, r.content[0].text);
  return JSON.parse(r.content[0].text);
};
const { project_id } = await call("project_init", {
  project_name: "demo",
  stack_mode: "local",
  delivery_mode: "docs",
});
assert(
  (await b.callTool({ name: "project_get_context", arguments: { project_id } }))
    .isError,
);
await call("project_save_artifact", {
  project_id,
  artifact_type: "TASKS",
  content: "- [ ] **A: demo**\n> **[CHECKPOINT GATE G1]**\n- [ ] B",
});
assert(
  (
    await call("task_complete", {
      project_id,
      task_id: "A",
      files_changed: [],
      decision_note: "done",
    })
  ).gate_reached,
);
assert.equal(
  (await call("gate_approve", { project_id, gate_id: "G1" })).task_id,
  "B",
);
const project = await call("project_init", {
  project_name: "Rekap",
  module_name: "fleet-downtime",
});
const ref = { project_id: project.project_id };
assert.equal(
  (await call("project_get_context", ref)).module_name,
  "fleet-downtime",
);
for (const artifact_type of ["BRIEF", "INPUT", "OUTPUT", "NOTES"])
  await call("project_save_artifact", {
    ...ref,
    artifact_type,
    content: "sample",
  });
assert.equal(
  (await call("project_get_context", { ...ref, scope: "full" })).docs.OUTPUT,
  "sample",
);
await call("project_save_artifact", {
  ...ref,
  artifact_type: "TASKS",
  content: "- [ ] T1 Rekap",
});
assert.equal(
  (await call("task_complete", { ...ref, task_id: "T1", decision_note: "ok" }))
    .status,
  "done",
);
const next = await a.getPrompt({ name: "run_next_task", arguments: ref });
assert.doesNotMatch(next.messages[0].content.text, /guided-app-builder/);
const names = (await pub.listPrompts()).prompts.map((p) => p.name);
assert.equal(names.includes("lock_prd"), !process.env.NO_BUILDER);
if (!process.env.NO_BUILDER)
  assert.match(
    (
      await pub.getPrompt({
        name: "start_discovery",
        arguments: { initial_idea: "app" },
      })
    ).messages[0].content.text,
    /guided-app-builder/,
  );
assert.match(
  (
    await pub.getPrompt({
      name: "start_module",
      arguments: { module_name: "fleet-downtime", goal: "delay" },
    })
  ).messages[0].content.text,
  /fleet-downtime/,
);
assert(
  (
    await a.callTool({
      name: "project_init",
      arguments: { project_name: "unknown", module_name: "missing" },
    })
  ).isError,
);
const unassigned = await call("project_init", { project_name: "Standalone" });
assert.equal(unassigned.status, "awaiting_tasks");
for (const key of ["start_discovery", "lock_prd", "slice_tasks"]) {
  assert.equal(names.includes(key), !process.env.NO_BUILDER);
  if (key !== "start_discovery" && !process.env.NO_BUILDER) {
    assert.match(
      (await a.getPrompt({ name: key, arguments: { project_id } })).messages[0]
        .content.text,
      /guided-app-builder/,
    );
  }
}
const catalog = JSON.parse(
  (await pub.readResource({ uri: "skill://catalog" })).contents[0].text,
);
assert.equal(
  catalog.some((item) => item.name === "guided-app-builder"),
  !process.env.NO_BUILDER,
);
assert.equal(
  (await b.listResources()).resources.some((r) =>
    r.uri.includes(ref.project_id),
  ),
  false,
);
const edit = await pub.getPrompt({
  name: "improve_module",
  arguments: { module_name: "fleet-downtime", change: "lintas shift" },
});
const instruction = edit.messages[0].content.text;
for (const part of [
  "REVISI",
  "lintas shift",
  "Rekap gangguan armada",
  "## Kasus uji",
  "## Riwayat",
])
  assert(instruction.includes(part));
await assert.rejects(
  pub.getPrompt({
    name: "improve_module",
    arguments: { module_name: "missing", change: "demo" },
  }),
);
console.log("OK");
await Promise.all([a, b, pub].map((c) => c.close()));
