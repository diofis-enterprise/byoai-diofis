# PRD: BYOAI Multi-Skill MCP Hub (byoai.biz.id)

[Bahasa Indonesia](PRD.md) | English

## 1. Product overview and goals

- **Project name:** `byoai-mcp-hub`.
- **Distribution:** Free SaaS at `byoai.biz.id` plus open-source self-hosting. Users bring their own AI; model costs follow their provider.
- **Domains:**
  - `https://byoai.biz.id` — open-source catalog, documentation and AI client connection guides.
  - `https://byoai.biz.id/mcp` — primary remote MCP endpoint.
  - `https://byoai.biz.id/health` — health check.
  - `https://mcp.byoai.biz.id/mcp` — optional alias, only after configuration and verification.
- **BYOAI / zero-token server:** The open-source MCP server runs on a self-managed machine or VPS without calling LLM APIs. Model token consumption belongs entirely to the user's AI client.
- **Two pillars:**
  1. **Project memory and context:** Store, track and serve project state (`PRD.md`, `TASKS.md`, `PROJECT_MEMORY.md`, active task pointer and checkpoint gate status).
  2. **Best practices and multi-skill frameworks:** Automatically discover `skills/<skill-name>/SKILL.md` and `references/`, loaded on demand to save client context.

## 2. Architecture and technology (self-hosted, zero-token)

- **Runtime:** Node.js (v20+ in the original design; current deployment requires Node.js 24) and strict TypeScript.
- **MCP SDK:** `@modelcontextprotocol/sdk`.
- **Transport:** Streamable HTTP / SSE at `https://byoai.biz.id/mcp`; optional stdio for local testing or self-hosting via npx.
- **Storage (design):** SQLite (better-sqlite3 or Drizzle SQLite) for project metadata, task pointers, decision logs and Markdown artifacts isolated by user and project. See README for current implementation.
- **Security:** Public read-only catalog and frameworks; optional Bearer token for user project memory; strict isolation between users and projects.

## 3. Component 1: Project memory and context

### A. MCP tools

| Tool | Main inputs | Deterministic behavior |
| --- | --- | --- |
| `project_init` | `project_name`, `stack_mode`, `delivery_mode` | Create a project, initialize memory and set Gate 0. |
| `project_save_artifact` | `project_id`, `artifact_type` (PRD, TASKS, AGENTS, MEMORY), `content` | Save or update specification documents and record revision timestamps. |
| `project_get_context` | `project_id`, `scope` (pointer_only, current_phase, full) | Return context efficiently; default scope includes active pointer, locked stack and next active task. |
| `task_complete` | `project_id`, `task_id`, `files_changed[]`, `decision_note` | Mark the task complete, advance the pointer and detect a checkpoint gate. |
| `gate_approve` | `project_id`, `gate_id` | Unlock the checkpoint after explicit user confirmation (e.g. "continue" or "lanjut"). |

### B. MCP resources (read-only state)

- `memory://projects/{project_id}/pointer` — short summary (under 300 tokens).
- `memory://projects/{project_id}/prd` — PRD contents.
- `memory://projects/{project_id}/tasks` — TASKS contents.
- `memory://projects/{project_id}/log` — project memory log.

## 4. Component 2: Best practices and multi-skill framework

### A. Skill discovery

Each folder in `skills/<skill-name>/` must contain `SKILL.md` with YAML frontmatter (`name`, `description`) and may contain `references/`. The first featured skill is `guided-app-builder`. Contributors submit new folders through pull requests; the server loads them on restart/reload.

### B. MCP prompts

| Prompt | Arguments | Purpose |
| --- | --- | --- |
| `list_skills` | `category` | List short skill names and descriptions. |
| `start_discovery` | `initial_idea` | Begin App Builder stage 1 (two-step anti-interrogation). |
| `lock_prd` | `project_id` | Begin stage 2 and engineering best practices. |
| `slice_tasks` | `project_id` | Begin stage 3 (phase by layer, frontend-first). |
| `run_next_task` | `project_id` | Begin stage 5 (one task per turn, using pointer_only). |

### C. MCP resources (lazy-loaded)

- `skill://catalog` — JSON metadata for all skills.
- `skill://{skill_name}/SKILL.md` — core skill instructions.
- `skill://{skill_name}/references/{filename}` — references and templates loaded when needed.

## 5. Deployment and operations

- **Minimum design resources:** 1 vCPU, 512 MB RAM.
- **Shared service:** Cloudflare Tunnel → Traefik → Node.js on BRIDGE; see [deploy/README.md](deploy/README.md).
  - `byoai.biz.id/` serves the static catalog in `docs/index.html`.
  - `byoai.biz.id/mcp` serves MCP at localhost:3001.
- **Process manager:** systemd (`byoai.service`); alternative proxies and process managers remain possible for self-hosting.
- **Health check:** GET /health returns `{ status: "ok", skills_loaded: N }`.
