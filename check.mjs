import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { DatabaseSync } from "node:sqlite";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

const BASE = "http://127.0.0.1:3901";
const MCP = BASE + "/mcp";
const ALLOWED = "https://byoai.biz.id";
const GEMINI = "https://gemini.google.com";
const REJECTED = "https://rejected.example";

const INIT = JSON.stringify({
  jsonrpc: "2.0",
  id: 1,
  method: "initialize",
  params: {
    protocolVersion: "2025-06-18",
    capabilities: {},
    clientInfo: { name: "check", version: "1" },
  },
});
const JSON_AND_SSE = "application/json, text/event-stream";

async function connect(key) {
  const c = new Client({ name: "check", version: "1" });
  await c.connect(
    new StreamableHTTPClientTransport(new URL(MCP), {
      requestInit: { headers: key ? { Authorization: "Bearer " + key } : {} },
    }),
  );
  return c;
}

// Node fetch tidak menegakkan CORS, jadi status dan header dilihat apa adanya.
const corsHeaders = (origin, method = "POST") => ({
  Origin: origin,
  "Access-Control-Request-Method": method,
  "Access-Control-Request-Headers":
    "content-type,authorization,mcp-protocol-version",
});

function assertCors(res, origin) {
  assert.equal(
    res.headers.get("access-control-allow-origin"),
    origin,
    "Access-Control-Allow-Origin harus origin yang diizinkan",
  );
  assert.match(res.headers.get("vary") || "", /origin/i);
  assert.match(
    res.headers.get("access-control-allow-methods") || "",
    /POST/,
  );
  assert.match(
    res.headers.get("access-control-allow-headers") || "",
    /authorization/i,
  );
}

const call = async (client, name, args) => {
  try {
    return await client.callTool({ name, arguments: args });
  } catch (e) {
    return { isError: true, content: [{ type: "text", text: String(e) }] };
  }
};
const firstText = (r) => r.content?.[0]?.text ?? "";

// --- CORS preflight ------------------------------------------------
for (const origin of [ALLOWED, GEMINI]) {
  const res = await fetch(MCP, {
    method: "OPTIONS",
    headers: corsHeaders(origin),
  });
  assert.equal(res.status, 204, "preflight origin " + origin);
  assertCors(res, origin);
}

const rejectedPreflight = await fetch(MCP, {
  method: "OPTIONS",
  headers: corsHeaders(REJECTED),
});
assert.equal(rejectedPreflight.status, 403);
assert.equal(rejectedPreflight.headers.get("access-control-allow-origin"), null);

const noOriginPreflight = await fetch(MCP, { method: "OPTIONS" });
assert.equal(noOriginPreflight.status, 204);
assert.match(noOriginPreflight.headers.get("allow") || "", /POST/);

// --- Origin enforcement on the real request ------------------------
for (const origin of [ALLOWED, GEMINI]) {
  const res = await fetch(MCP, {
    method: "POST",
    headers: {
      Origin: origin,
      "Content-Type": "application/json",
      Accept: JSON_AND_SSE,
    },
    body: INIT,
  });
  assert.equal(res.status, 200, "POST origin " + origin);
  assertCors(res, origin);
}

const rejectedPost = await fetch(MCP, {
  method: "POST",
  headers: {
    Origin: REJECTED,
    "Content-Type": "application/json",
    Accept: JSON_AND_SSE,
  },
  body: INIT,
});
assert.equal(rejectedPost.status, 403);
assert.equal(rejectedPost.headers.get("access-control-allow-origin"), null);

const noOriginPost = await fetch(MCP, {
  method: "POST",
  headers: { "Content-Type": "application/json", Accept: JSON_AND_SSE },
  body: INIT,
});
assert.equal(noOriginPost.status, 200);

// --- Stateless Streamable HTTP methods -----------------------------
const getRes = await fetch(MCP, {
  method: "GET",
  headers: { Accept: "text/event-stream", Origin: GEMINI },
});
assert.equal(getRes.status, 405);
assert.match(getRes.headers.get("allow") || "", /POST/);
assertCors(getRes, GEMINI);

const deleteRes = await fetch(MCP, {
  method: "DELETE",
  headers: { Origin: GEMINI },
});
assert.equal(deleteRes.status, 405);
assert.match(deleteRes.headers.get("allow") || "", /POST/);

// --- Anonymous client: framework read-only + optional contribution ---------------------------
const pub = await connect();
const pubServer = pub.getServerVersion();
assert.equal(pubServer.name, "byoai");

const pubTools = (await pub.listTools()).tools.map((t) => t.name).sort();
const anonNames = [
  "create_module",
  "get_reference",
  "get_skill",
  "learning_prepare",
  "list_skills",
  "start_module",
];
assert.deepEqual(pubTools, anonNames);
assert(
  !pubTools.includes("project_init"),
  "tool memori tidak boleh tersedia tanpa autentikasi",
);

const skills = JSON.parse(firstText(await call(pub, "list_skills", {})));
assert(Array.isArray(skills));
assert(skills.some((s) => s.name === "guided-app-builder"));
assert(skills.some((s) => s.name === "module-author"));

const skill = await call(pub, "get_skill", { name: "guided-app-builder" });
assert(!skill.isError);
assert.match(firstText(skill), /# Guided App Builder/);
assert.match(firstText(skill), /Adaptive discovery \(interview before specification\)/);
assert.match(firstText(skill), /PPOB \/ pulsa \/ paket data/);
assert.match(firstText(skill), /PRD only/);
assert.doesNotMatch(firstText(skill), /stop interrogating|at most 2 light steps/i);
const discoveryCases = await call(pub, "get_reference", {
  name: "guided-app-builder",
  file: "discovery-cases.md",
});
assert(!discoveryCases.isError);
assert.match(firstText(discoveryCases), /D01/);
assert.match(firstText(discoveryCases), /D08/);
const skillResource = await pub.readResource({
  uri: "skill://guided-app-builder/SKILL.md",
});
assert.equal(skillResource.contents[0].text, firstText(skill));


assert.equal(
  (await call(pub, "get_skill", { name: "does-not-exist" })).isError,
  true,
);
assert.equal(
  (await call(pub, "get_skill", { name: "../package" })).isError,
  true,
  "nama skill tidak boleh keluar dari peta resource",
);

const reference = await call(pub, "get_reference", {
  name: "guided-app-builder",
  file: "artifact-templates.md",
});
assert(!reference.isError);
assert.match(firstText(reference), /Artifact Templates/);
assert.equal(
  (
    await call(pub, "get_reference", {
      name: "guided-app-builder",
      file: "missing.md",
    })
  ).isError,
  true,
);
assert.equal(
  (
    await call(pub, "get_reference", {
      name: "module-author",
      file: "../SKILL.md",
    })
  ).isError,
  true,
  "reference tidak boleh keluar dari folder references",
);

const started = await call(pub, "start_module", {
  module_name: "module-author",
  goal: "demo",
});
assert(!started.isError);
assert.match(firstText(started), /skill:\/\/module-author\/SKILL\.md/);
assert.equal(
  (
    await call(pub, "start_module", {
      module_name: "does-not-exist",
      goal: "demo",
    })
  ).isError,
  true,
);

// create_module publik hanya teks; tidak boleh menyentuh tabel projects.
const db = new DatabaseSync(process.env.DATA_DIR + "/memory.sqlite");
const rows = () =>
  Number(db.prepare("SELECT COUNT(*) AS n FROM projects").get().n);
assert.equal(rows(), 0);
const authored = await call(pub, "create_module", {
  field: "mining",
  outcome: "delay",
});
assert(!authored.isError);
assert.match(firstText(authored), /skill:\/\/module-author\/SKILL\.md/);
assert.equal(rows(), 0, "create_module publik tidak boleh menulis state");
assert.equal(
  (await call(pub, "project_get_context", { project_id: crypto.randomUUID() }))
    .isError,
  true,
  "tool memori harus tidak dikenal tanpa autentikasi",
);

// --- Prompts and resources tetap tersedia --------------------------
const prompts = (await pub.listPrompts()).prompts.map((p) => p.name).sort();
assert.deepEqual(prompts, [
  "create_module",
  "list_skills",
  "lock_prd",
  "run_next_task",
  "slice_tasks",
  "start_discovery",
  "start_module",
]);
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

const uris = (await pub.listResources()).resources.map((r) => r.uri);
assert(uris.includes("skill://catalog"));
assert(uris.includes("skill://guided-app-builder/references/artifact-templates.md"));

// --- Authenticated client: memory tools remain isolated ------------
const a = await connect("demo-a");
const b = await connect("demo-b");

const aTools = (await a.listTools()).tools.map((t) => t.name).sort();
assert.deepEqual(aTools, [
  ...anonNames,
  "gate_approve",
  "project_get_context",
  "project_init",
  "project_save_artifact",
  "task_complete",
].sort());

const { project_id } = JSON.parse(
  firstText(
    await call(a, "project_init", {
      project_name: "demo",
      stack_mode: "local",
      delivery_mode: "docs",
    }),
  ),
);
assert.match(project_id, /^[0-9a-f-]{36}$/);
assert.equal(rows(), 1);

const bRead = await call(b, "project_get_context", { project_id });
assert.equal(bRead.isError, true, "kunci lain tidak boleh membaca proyek");

await call(a, "project_save_artifact", {
  project_id,
  artifact_type: "TASKS",
  content: "- [ ] **A: demo**\n> **[CHECKPOINT GATE G1]**\n- [ ] B",
});
assert(
  JSON.parse(
    firstText(
      await call(a, "task_complete", {
        project_id,
        task_id: "A",
        files_changed: [],
        decision_note: "done",
      }),
    ),
  ).gate_reached,
);
assert.equal(
  JSON.parse(
    firstText(await call(a, "gate_approve", { project_id, gate_id: "G1" })),
  ).task_id,
  "B",
);
assert(!(await call(a, "create_module", { field: "mining", outcome: "delay" })).isError);
assert.equal(rows(), 1, "create_module terautentikasi juga tidak menulis proyek");

// Learning Lab: no recording before explicit consent; only human review route submits.
const ldb = new DatabaseSync(process.env.DATA_DIR + "/learning.sqlite");
const lcount = (state) => Number(ldb.prepare("SELECT count(*) AS n FROM learning_sessions WHERE state=?").get(state).n);
assert.equal(lcount("draft"),0);assert.equal(lcount("submitted"),0);
const sample = {framework:"guided-app-builder",client:"Gemini",language:"id",outcome:"unknown",completeness:"excerpt",turns:[{role:"user",text:"synthetic app idea"},{role:"assistant",text:"Who uses the app?"}]};
assert((await call(pub,"learning_prepare",{...sample,consent:false})).isError);
assert((await call(pub,"learning_prepare",{...sample,consent:true,turns:[{role:"user",text:"customer@example.com"}]})).isError);
assert.equal(lcount("draft"),0);
const draft=JSON.parse(firstText(await call(pub,"learning_prepare",{...sample,consent:true})));
assert.equal(draft.status,"draft");
assert.equal(lcount("draft"),1);assert.equal(lcount("submitted"),0);
const exported=()=>execFileSync(process.execPath,["learning-export.mjs",process.env.DATA_DIR+"/learning.sqlite"],{encoding:"utf8"}).trim();
assert.equal(exported(),"");
const [lid,token]=new URL(draft.review_url).hash.slice(1).split(".");
const access={id:lid,token};
const api=(action,data,origin=BASE)=>fetch(BASE+"/learning-api/"+action,{method:"POST",headers:{"Content-Type":"application/json",Origin:origin},body:JSON.stringify(data)});
assert.equal((await api("review",access,REJECTED)).status,403);
assert.equal((await api("review",{...access,token:"0".repeat(64)})).status,400);
assert.equal((await api("delete",{...access,token:"0".repeat(64)})).status,400);
const review=await (await api("review",access)).json();
assert.equal(review.state,"draft");assert.deepEqual(review.payload,sample);assert.match(review.revision,/^[0-9a-f]{64}$/);
assert.equal((await api("submit",{...access,consent:false,payload:sample})).status,400);
assert.equal(lcount("submitted"),0);
const edited={...sample,feedback:"synthetic review"};
assert.equal((await api("submit",{...access,consent:true,payload:edited})).status,200);
assert.equal(lcount("submitted"),1);assert.equal(lcount("draft"),0);
const exportedRow=JSON.parse(exported());assert.deepEqual(exportedRow.payload,edited);assert(!("token_hash" in exportedRow));
assert.equal((await api("submit",{...access,consent:true,payload:edited})).status,400);
assert.deepEqual((await (await api("review",access)).json()).payload,edited);
assert.equal((await api("delete",access)).status,200);assert.equal(lcount("submitted"),0);assert.equal(exported(),"");
assert.equal((await api("review",access)).status,400);
const manual=await (await api("prepare",{...sample,consent:true})).json();
assert.equal(manual.status,"draft");assert.equal(lcount("draft"),1);
const [mid,mtoken]=new URL(manual.review_url).hash.slice(1).split(".");
ldb.prepare("UPDATE learning_sessions SET expires_at=0 WHERE id=?").run(mid);
assert.equal((await api("review",{id:mid,token:mtoken})).status,400);assert.equal(lcount("draft"),0);
assert.equal(rows(),1,"learning must not change project memory");
const page=await fetch(BASE+"/learning.html");assert.equal(page.status,200);assert.match(page.headers.get("content-security-policy"),/frame-ancestors 'none'/);
ldb.close();
console.log("OK");
await Promise.all([a, b, pub].map((c) => c.close()));
