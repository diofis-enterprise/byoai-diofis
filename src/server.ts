import express from "express";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { DatabaseSync } from "node:sqlite";
import { mkdirSync, readdirSync, readFileSync, existsSync } from "node:fs";
import { randomUUID, createHash } from "node:crypto";
import matter from "gray-matter";
import { z } from "zod";
import { createLearningLab } from "./learning.js";

const dir = process.env.DATA_DIR || "./data";
mkdirSync(dir, { recursive: true });
// Saat dilayani Traefik, Host header berisi domain publik. Loopback tetap
// diterima untuk uji lokal; tambahan host diatur lewat ALLOWED_HOSTS.
const allowedHosts = new Set(
  (process.env.ALLOWED_HOSTS || "localhost,127.0.0.1")
    .split(",")
    .map((h) => h.trim().toLowerCase())
    .filter(Boolean),
);
// Klien desktop tidak mengirim Origin. Hanya origin yang didaftarkan eksplisit
// (mis. klien web) yang boleh lewat; selain itu tetap ditolak seperti semula.
// Dua origin di bawah adalah satu-satunya yang disetujui; ALLOWED_ORIGINS dapat
// menimpanya, tetapi tidak pernah menjadi wildcard.
const DEFAULT_ALLOWED_ORIGINS =
  "https://gemini.google.com,https://byoai.biz.id";
const allowedOrigins = new Set(
  (process.env.ALLOWED_ORIGINS || DEFAULT_ALLOWED_ORIGINS)
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean),
);
const db = new DatabaseSync(dir + "/memory.sqlite");
db.exec(
  "CREATE TABLE IF NOT EXISTS projects(owner TEXT,id TEXT,state TEXT,PRIMARY KEY(owner,id))",
);
const resources = new Map<string, string>();
const catalog: { name: string; description: string }[] = [];
for (const folder of readdirSync("skills")) {
  const root = "skills/" + folder;
  if (!existsSync(root + "/SKILL.md")) continue;
  const raw = readFileSync(root + "/SKILL.md", "utf8");
  const { name, description } = matter(raw).data;
  if (
    name !== folder ||
    !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(folder) ||
    typeof description !== "string" ||
    !description.trim()
  )
    throw Error(folder);
  catalog.push({ name, description });
  resources.set("skill://" + name + "/SKILL.md", raw);
  if (existsSync(root + "/references"))
    for (const f of readdirSync(root + "/references"))
      if (f.endsWith(".md"))
        resources.set(
          "skill://" + name + "/references/" + f,
          readFileSync(root + "/references/" + f, "utf8"),
        );
}
resources.set("skill://catalog", JSON.stringify(catalog));
type State = {
  project_name: string;
  stack_mode: string;
  delivery_mode: string;
  docs: Record<string, string>;
  log: unknown[];
};
function pointer(p: State) {
  for (const line of (p.docs.TASKS || "").split("\n")) {
    const task = line.match(/^\s*[-*] \[ \]\s+\**([\w.-]+)/);
    if (task) return { task_id: task[1], title: line.slice(0, 300) };
    const gate = line.match(/\[CHECKPOINT GATE(?: ([^\]]+))?\]/);
    if (gate) return { gate_id: gate[1] || "checkpoint", gate_reached: true };
  }
  return { status: p.docs.TASKS ? "done" : "awaiting_tasks" };
}
const str = z.string().trim().min(1).max(150);
const id = { project_id: z.string().uuid() };
const result = (v: unknown) => ({
  content: [{ type: "text" as const, text: JSON.stringify(v) }],
});
const textResult = (text: string) => ({
  content: [{ type: "text" as const, text }],
});
// Dipakai bersama oleh prompt dan tool publik agar panduannya tidak duplikat.
const skillUri = (name: string) => "skill://" + name + "/SKILL.md";
function skillBody(name: string) {
  const text = resources.get(skillUri(name));
  if (!text) throw Error("Unknown module. Read skill://catalog");
  return text;
}
function moduleAuthoring(field: string, outcome: string) {
  return (
    "Read skill://module-author/SKILL.md and guide the expert in their language. Field and desired outcome: " +
    JSON.stringify({ field, outcome })
  );
}
function moduleStart(moduleName: string, goal: string) {
  const uri = skillUri(moduleName);
  if (!resources.has(uri)) throw Error("Unknown module. Read skill://catalog");
  return "Read " + uri + " and follow its workflow for this goal: " + goal;
}
const port = Number(process.env.PORT || 3001);
const learning = process.env.LEARNING_ENABLED === "1"
  ? createLearningLab(dir, process.env.LEARNING_PUBLIC_URL || "http://127.0.0.1:" + port, (name) => {
      skillBody(name);
      const prefix = "skill://" + name + "/";
      const entries = [...resources.entries()].filter(([uri]) => uri.startsWith(prefix)).sort(([a], [b]) => a.localeCompare(b));
      return createHash("sha256").update(JSON.stringify(entries)).digest("hex");
    })
  : undefined;
function server(owner: string) {
  const s = new McpServer({ name: "byoai", version: "0.1.0" });
  for (const [uri, text] of resources)
    s.resource(uri, uri, async () => ({ contents: [{ uri, text }] }));
  const prompt = (text: string) => ({
    messages: [
      { role: "user" as const, content: { type: "text" as const, text } },
    ],
  });
  s.prompt("list_skills", () =>
    prompt("Read skill://catalog and list available skills."),
  );
  s.prompt("start_discovery", { initial_idea: str }, (a) =>
    prompt(
      "Follow skill://guided-app-builder/SKILL.md stage 1 for " +
        a.initial_idea,
    ),
  );
  for (const [name, step] of Object.entries({
    lock_prd: "Lock PRD after confirmation",
    slice_tasks: "Slice frontend-first tasks by phase and layer",
    run_next_task: "Run only the active task. Stop at gates.",
  }))
    s.prompt(name, id, (a) =>
      prompt(
        "Follow skill://guided-app-builder/SKILL.md. Read project_get_context for " +
          a.project_id +
          ". " +
          step,
      ),
    );
  s.prompt("create_module", { field: str, outcome: str }, (a) =>
    prompt(moduleAuthoring(a.field, a.outcome)),
  );
  s.prompt("start_module", { module_name: str, goal: str }, (a) =>
    prompt(moduleStart(a.module_name, a.goal)),
  );
  // Tool publik read-only: katalog, isi skill/reference, dan panduan authoring.
  // Tidak ada akses ke tabel projects; create_module hanya mengembalikan teks.
  s.tool("list_skills", {}, () => result(catalog));
  s.tool("get_skill", { name: str }, (a) => textResult(skillBody(a.name)));
  s.tool("get_reference", { name: str, file: str }, (a) => {
    const text = resources.get(
      "skill://" + a.name + "/references/" + a.file,
    );
    if (!text) throw Error("Unknown reference. Read skill://catalog");
    return textResult(text);
  });
  s.tool("start_module", { module_name: str, goal: str }, (a) =>
    textResult(moduleStart(a.module_name, a.goal)),
  );
  s.tool("create_module", { field: str, outcome: str }, (a) =>
    textResult(moduleAuthoring(a.field, a.outcome)),
  );
  learning?.register(s);
  if (!owner) return s;
  function read(key: string) {
    const row = db
      .prepare("SELECT state FROM projects WHERE owner=? AND id=?")
      .get(owner, key);
    if (!row) throw Error("Unknown project");
    return JSON.parse(String(row.state)) as State;
  }
  function save(key: string, p: State, event: unknown) {
    p.log.push({ at: new Date().toISOString(), event });
    db.prepare("INSERT OR REPLACE INTO projects VALUES(?,?,?)").run(
      owner,
      key,
      JSON.stringify(p),
    );
    return result({ project_id: key, ...pointer(p) });
  }
  s.tool(
    "project_init",
    { project_name: str, stack_mode: str, delivery_mode: str },
    (a) =>
      save(randomUUID(), { ...a, docs: { MEMORY: "Gate 0" }, log: [] }, "init"),
  );
  s.tool(
    "project_save_artifact",
    {
      ...id,
      artifact_type: z.enum(["PRD", "TASKS", "AGENTS", "MEMORY"]),
      content: z.string().max(250000),
    },
    (a) => {
      const p = read(a.project_id);
      if (a.artifact_type === "TASKS" && pointer(p).gate_reached)
        throw Error("Approve gate first");
      p.docs[a.artifact_type] = a.content;
      return save(a.project_id, p, a.artifact_type);
    },
  );
  s.tool(
    "project_get_context",
    {
      ...id,
      scope: z
        .enum(["pointer_only", "current_phase", "full"])
        .default("pointer_only"),
    },
    (a) => {
      const p = read(a.project_id);
      const active = pointer(p);
      const phase = p.docs.TASKS?.split(/\[CHECKPOINT GATE/)[0]
        .split("\n")
        .filter((l) => l.includes("[ ]"));
      return result(
        a.scope === "full"
          ? p
          : {
              stack: p.stack_mode,
              active,
              phase: a.scope === "current_phase" ? phase : undefined,
            },
      );
    },
  );
  s.tool(
    "task_complete",
    { ...id, task_id: str, files_changed: z.array(str), decision_note: str },
    (a) => {
      const p = read(a.project_id);
      if (pointer(p).task_id !== a.task_id) throw Error("Not active");
      p.docs.TASKS = p.docs.TASKS.replace(
        /^(\s*[-*] )\[ \](?=\s+\**[\w.-]+)/m,
        "$1[x]",
      );
      return save(a.project_id, p, a);
    },
  );
  s.tool("gate_approve", { ...id, gate_id: str }, (a) => {
    const p = read(a.project_id);
    if (pointer(p).gate_id !== a.gate_id) throw Error("Wrong gate");
    p.docs.TASKS = p.docs.TASKS.replace("[CHECKPOINT GATE", "[APPROVED");
    return save(a.project_id, p, a);
  });
  for (const row of db
    .prepare("SELECT id FROM projects WHERE owner=?")
    .all(owner))
    for (const k of ["pointer", "prd", "tasks", "log"]) {
      const uri = "memory://projects/" + row.id + "/" + k;
      s.resource(uri, uri, async () => {
        const p = read(String(row.id));
        return {
          contents: [
            {
              uri,
              text:
                k === "pointer"
                  ? JSON.stringify(pointer(p))
                  : k === "log"
                    ? JSON.stringify(p.log)
                    : p.docs[k.toUpperCase()] || "",
            },
          ],
        };
      });
    }
  return s;
}
const app = express();
learning?.mount(app);
if (!learning) {
  app.use("/learning-api", (_req, res) => { res.sendStatus(404); });
  app.get("/learning.html", (_req, res) => { res.sendStatus(404); });
}
app.get("/health", (_, res) =>
  res.json({ status: "ok", skills_loaded: catalog.length }),
);
// CORS ketat: hanya origin di ALLOWED_ORIGINS yang mendapat header CORS.
// Preflight dijawab 204; origin lain ditolak 403 (tanpa wildcard).
app.use("/mcp", (req, res, next) => {
  const origin = req.headers.origin;
  if (!origin) {
    if (req.method === "OPTIONS") {
      res.setHeader("Allow", "POST");
      return void res.sendStatus(204);
    }
    return next();
  }
  res.setHeader("Vary", "Origin");
  if (!allowedOrigins.has(origin)) return void res.sendStatus(403);
  res.setHeader("Access-Control-Allow-Origin", origin);
  res.setHeader("Access-Control-Allow-Methods", "POST, GET, DELETE, OPTIONS");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization, MCP-Protocol-Version, MCP-Session-Id, Last-Event-ID",
  );
  res.setHeader("Access-Control-Max-Age", "600");
  if (req.method === "OPTIONS") return void res.sendStatus(204);
  next();
});
// Server stateless: tidak ada stream SSE untuk GET dan tidak ada sesi untuk
// DELETE. Spesifikasi Streamable HTTP membolehkan 405 Method Not Allowed.
app.get("/mcp", (_, res) => {
  res.setHeader("Allow", "POST");
  res.sendStatus(405);
});
app.delete("/mcp", (_, res) => {
  res.setHeader("Allow", "POST");
  res.sendStatus(405);
});
app.post("/mcp", express.json({ limit: "1mb" }), async (req, res) => {
  if (
    !allowedHosts.has(req.hostname.toLowerCase()) ||
    (req.headers.origin && !allowedOrigins.has(req.headers.origin))
  )
    return void res.sendStatus(403);
  const auth = req.headers.authorization;
  const keys = (process.env.API_KEY_OPTIONAL || "").split(",").filter(Boolean);
  if (auth && !keys.some((k) => auth === "Bearer " + k))
    return void res.sendStatus(401);
  const s = server(auth ? createHash("sha256").update(auth).digest("hex") : "");
  const t = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
  });
  res.on("close", () => void s.close());
  await s.connect(t);
  await t.handleRequest(req, res, req.body);
});
// Katalog statis (docs/index.html) untuk byoai.biz.id.
app.use(express.static("docs"));
app.listen(port, "127.0.0.1");
