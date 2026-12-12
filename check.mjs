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
console.log("OK");
await Promise.all([a, b, pub].map((c) => c.close()));
