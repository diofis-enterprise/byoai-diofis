import { DatabaseSync } from "node:sqlite";
import { randomBytes, randomUUID, createHash } from "node:crypto";
import { chmodSync, openSync, closeSync } from "node:fs";
import { join } from "node:path";
import type { Express } from "express";
import express from "express";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

const DAY = 86400000;
const MAX_BYTES = 64000;
const MAX_ROWS = 500;
const PURPOSE = "framework-quality-v1";
const sha = (s: string) => createHash("sha256").update(s).digest("hex");
const short = z.string().trim().min(1).max(100);
const turn = z.object({
  role: z.enum(["user", "assistant"]),
  text: z.string().trim().min(1).max(4000),
}).strict();
const payloadShape = {
  framework: short,
  client: short,
  model: short.optional(),
  language: short,
  domain: short.optional(),
  outcome: z.enum(["completed", "abandoned", "in_progress", "unknown"]),
  completeness: z.enum(["excerpt", "complete", "unknown"]),
  turns: z.array(turn).min(1).max(80),
  feedback: z.string().trim().max(2000).optional(),
};
const payloadSchema = z.object(payloadShape).strict();
type Payload = z.infer<typeof payloadSchema>;
const consentShape = {
  ...payloadShape,
  consent: z.literal(true),
};
const prepareSchema = z.object(consentShape).strict();
const accessSchema = z.object({
  id: z.string().uuid(),
  token: z.string().regex(/^[a-f0-9]{64}$/),
}).strict();
const submitSchema = accessSchema.extend({
  consent: z.literal(true),
  payload: payloadSchema,
}).strict();

export function createLearningLab(dir: string, publicUrl: string, revision: (name: string) => string) {
  const origin = new URL(publicUrl);
  if (origin.origin !== publicUrl || !["http:", "https:"].includes(origin.protocol)
      || (origin.protocol === "http:" && !["127.0.0.1", "localhost"].includes(origin.hostname)))
    throw Error("Invalid LEARNING_PUBLIC_URL");
  const file = join(dir, "learning.sqlite");
  closeSync(openSync(file, "a", 0o600));
  chmodSync(file, 0o600);
  const db = new DatabaseSync(file);
  db.exec(`
    PRAGMA secure_delete = ON;
    CREATE TABLE IF NOT EXISTS learning_sessions (
      id TEXT PRIMARY KEY, token_hash TEXT NOT NULL,
      state TEXT NOT NULL CHECK(state IN ('draft','submitted')),
      revision TEXT NOT NULL, purpose TEXT NOT NULL,
      source TEXT NOT NULL, created_at INTEGER NOT NULL,
      submitted_at INTEGER, expires_at INTEGER NOT NULL,
      payload TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS learning_expiry ON learning_sessions(expires_at);
  `);
  const purge = () => db.prepare("DELETE FROM learning_sessions WHERE expires_at <= ?").run(Date.now());
  purge();
  const timer = setInterval(purge, 3600000);
  timer.unref();
  let windowStart = Date.now(), count = 0;
  function throttle() {
    if (Date.now() - windowStart >= 60000) { windowStart = Date.now(); count = 0; }
    if (++count > 20) throw Error("Learning Lab temporarily busy");
  }
  function validate(p: Payload) {
    const json = JSON.stringify(p);
    if (Buffer.byteLength(json) > MAX_BYTES) throw Error("Contribution too large");
    // Conservative checks only; human review is mandatory. Not a DLP guarantee.
    if (/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}|(?:\+?\d[\s().-]*){9,}|-----BEGIN [^-]+PRIVATE KEY-----|(?:bearer\s+[A-Za-z0-9._~-]{12,})|(?:api[_ -]?key|password|secret|token|pin)\s*[:=]\s*[^\s,;]{4,}/i.test(json))
      throw Error("Possible sensitive data; remove it and review again");
    return json;
  }
  function prepare(input: z.infer<typeof prepareSchema>, source: "mcp" | "manual") {
    const { consent, ...payload } = prepareSchema.parse(input);
    if (!consent) throw Error("Explicit consent required");
    const json = validate(payload);
    const rev = revision(payload.framework);
    purge();
    throttle();
    if (Number(db.prepare("SELECT count(*) AS n FROM learning_sessions").get()?.n) >= MAX_ROWS)
      throw Error("Learning Lab capacity reached");
    const id = randomUUID(), token = randomBytes(32).toString("hex"), now = Date.now();
    db.prepare("INSERT INTO learning_sessions VALUES (?,?,'draft',?,?,?, ?,NULL,?,?)")
      .run(id, sha(token), rev, PURPOSE, source, now, now + DAY, json);
    return { id, review_url: publicUrl + "/learning.html#" + id + "." + token,
      status: "draft", expires_at: new Date(now + DAY).toISOString(),
      message: "Draft only. Open the private review link yourself, edit or delete it, and explicitly submit it to the research dataset. Keep the link private; it controls this contribution." };
  }
  function owned(a: z.infer<typeof accessSchema>) {
    purge();
    const row = db.prepare("SELECT * FROM learning_sessions WHERE id=? AND token_hash=?")
      .get(a.id, sha(a.token));
    if (!row) throw Error("Contribution not found or expired");
    return row;
  }
  function review(a: z.infer<typeof accessSchema>) {
    const row = owned(a);
    return { state: row.state, revision: row.revision, purpose: row.purpose, source: row.source,
      expires_at: new Date(Number(row.expires_at)).toISOString(),
      payload: JSON.parse(String(row.payload)) };
  }
  function submit(a: z.infer<typeof submitSchema>) {
    const row = owned(a);
    if (row.state !== "draft") throw Error("Contribution already submitted");
    const old = JSON.parse(String(row.payload)) as Payload;
    if (a.payload.framework !== old.framework) throw Error("Framework cannot change");
    const json = validate(a.payload), now = Date.now();
    const changed = db.prepare("UPDATE learning_sessions SET state='submitted',payload=?,submitted_at=?,expires_at=? WHERE id=? AND token_hash=? AND state='draft'")
      .run(json, now, now + 90 * DAY, a.id, sha(a.token));
    if (Number(changed.changes) !== 1) throw Error("Contribution not found");
    return { status: "submitted", expires_at: new Date(now + 90 * DAY).toISOString() };
  }
  function remove(a: z.infer<typeof accessSchema>) {
    owned(a);
    db.prepare("DELETE FROM learning_sessions WHERE id=? AND token_hash=?").run(a.id, sha(a.token));
    return { status: "deleted" };
  }
  return {
    register(s: McpServer) {
      s.tool("learning_prepare", "Optional research contribution. Only after the user explicitly agrees to share a reviewed, redacted transcript. Creates a temporary private draft, not a submitted dataset entry. User must open the review link to finalize. Never call automatically.", consentShape, (a) => ({
        content: [{ type: "text" as const, text: JSON.stringify(prepare(a, "mcp")) }],
      }));
    },
    mount(app: Express) {
      const endpoint = express.Router();
      endpoint.use((req, res, next) => {
        res.setHeader("Cache-Control", "no-store");
        res.setHeader("Referrer-Policy", "no-referrer");
        // Browser-only write/review API. No cross-origin access, no cookies.
        if (req.headers.origin !== publicUrl || req.hostname.toLowerCase() !== origin.hostname.toLowerCase())
          return void res.sendStatus(403);
        if (req.method !== "POST" || !req.is("application/json"))
          return void res.sendStatus(405);
        next();
      });
      endpoint.use(express.json({ limit: "96kb" }));
      endpoint.post("/:action", (req, res) => {
        try {
          switch (req.params.action) {
            case "prepare": res.json(prepare(prepareSchema.parse(req.body), "manual")); break;
            case "review": res.json(review(accessSchema.parse(req.body))); break;
            case "submit": res.json(submit(submitSchema.parse(req.body))); break;
            case "delete": res.json(remove(accessSchema.parse(req.body))); break;
            default: res.sendStatus(404);
          }
        } catch (e) {
          // Never echo raw payloads, tokens, validation values or internal errors.
          const message = e instanceof z.ZodError ? "Invalid contribution format" :
            e instanceof Error && /^(Possible sensitive data|Contribution too large|Learning Lab|Contribution not found|Contribution already submitted|Framework cannot change|Unknown module)/.test(e.message) ? e.message : "Request rejected";
          res.status(400).json({ error: message });
        }
      });
      app.use("/learning-api", endpoint);
      app.get("/learning.html", (_req, res) => {
        res.setHeader("Cache-Control", "no-store");
        res.setHeader("Referrer-Policy", "no-referrer");
        res.setHeader("Content-Security-Policy", "default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'");
        res.sendFile("learning.html", { root: "docs" });
      });
    },
  };
}
