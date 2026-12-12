---
name: guided-app-builder
description: Guide users (from non-coders to developers) from a raw app idea to a production-ready fullstack application or AI coding agent spec pack (PRD.md, TASKS.md, AGENTS.md, PROJECT_MEMORY.md) using a beginner-friendly adaptive zero-jargon discovery flow, automatic coding best practices, Frontend-First Phase x Layer task slicing, and gated one-task-per-loop execution. Platform-neutral and MCP-ready (BYOAI). Use whenever the user wants to create, plan, or build an app or web application, including casual triggers like "bantu saya buat app", "saya mau bikin aplikasi", "bikin app", "saya punya ide aplikasi", "buat aplikasi fullstack", "bikin web app", "mulai project baru", "pecah PRD jadi task", or "help me build an app".
---

# Guided App Builder

Turn a simple app request into a well-architected fullstack application or a ready-to-run AI coding agent specification pack (`PRD.md`, `TASKS.md`, `AGENTS.md`, `PROJECT_MEMORY.md`) through a low-friction adaptive brainstorming flow, automatic engineering best practices, Frontend-First `Phase x Layer` task slicing, and single-task execution loops with checkpoint gates.

Designed to be **platform-neutral (BYOAI)** and **MCP-ready**: can be used as text across AI clients (Cursor, Claude Code, Codex, Gemini, Windsurf, or chat interfaces) and integrates cleanly with an MCP server providing Curated Frameworks (`Resources`/`Prompts`) and Project Memory (`Tools`/`Resources`).

## When to Use

- The user says casual phrases like `"bantu saya buat app"`, `"saya mau bikin aplikasi"`, `"bikin app untuk usaha saya"`, `"saya punya ide aplikasi"`, or `"help me build an app"`.
- The user wants to start, plan, or build a web or fullstack application from scratch, even with zero coding knowledge.
- The user wants to turn an app idea into structured spec files (`PRD.md`, `TASKS.md`, `AGENTS.md`, `PROJECT_MEMORY.md`) for AI coding agents.
- The user wants step-by-step fullstack execution with UI previews and human verification gates instead of messy one-shot code dumps.

## Context & MCP Discipline (Token-Efficient)

- **Lazy-Load Templates:** Do NOT load or dump full artifact schemas (`references/artifact-templates.md` or equivalent MCP `Resources`) during Stage 1 discovery. Fetch them only when entering Stage 2 (`PRD.md`) or Stage 3 (`TASKS.md`).
- **MCP Integration (When Connected):** If an MCP server for Project Memory & Framework is connected, read/write `PRD.md`, `TASKS.md`, and `PROJECT_MEMORY.md` state via the provided MCP tools/resources instead of asking the user to manually copy-paste files. Otherwise, fall back cleanly to local workspace files or copy-ready Markdown blocks.

## Steps

### Stage 1: Adaptive discovery

Start in the user's language. Ask one everyday question per turn, only when the answer changes a decision. Do not ask beginners to choose technical components. Never repeat information already supplied.

1. If the idea is vague, ask what daily activity needs improvement and who does it. Otherwise begin with a short proposed main journey and a concrete outcome. If a PRD exists, check it for contradictions and gaps instead of restarting.
2. Offer a quick draft or guided refinement. Two light turns are a useful opening, not a deadline for locking requirements. If the user only wants a PRD, deliver it without forcing a build or delivery-mode questionnaire.
3. Keep a decision ledger with ID, evidence, impact and status (confirmed, suggested, unknown or conflicting). Prioritize decisions by impact on money, permissions, data integrity, core workflow and cost of reversal. Ask the highest-impact unresolved question first, explain why it matters and offer a plausible example. Infer reversible visual defaults and label them. Stop asking when remaining choices can safely be deferred.
4. Walk through a real day from trigger to completion. Detect roles, handoffs, business rules, units, volumes, connectivity and existing systems. For existing software inspect authorized project context first, reuse naming and integrations, document migration constraints. Never assume greenfield. If another relevant module is available, use its relevant domain rules as evidence with source and scope. Resolve conflicts with the owner.
5. Branch only on relevant signals. For a cashier with multiple shifts ask who may cancel a paid sale after closing. If cancellation is allowed, trace refund, stock, receipts and audit. For bookings test overlapping reservations. For offline work ask what to do when two devices change the same record. For read-only reports skip payment and checkout questions. For sensitive data clarify visibility and retention. Never invent compliance requirements.
6. Replay one ordinary case and one failure in plain language. Confirm the expected outcome and show unresolved high-impact choices. Offer PRD only, full document pack, guided build or pack plus build as relevant. A quick draft may carry open questions. Do not mark affected scope ready for implementation until resolved. When answers change, update affected requirements, tasks and acceptance tests and reopen only affected approvals.

### Stage 2: Inject Coding Best Practices & Lock `PRD.md`

When drafting, use references/artifact-templates.md if available. In an ordinary chat without files, produce a self-contained PRD including the summary, MVP goal and measure, scope exclusions, roles, journey, data, rules, exceptions, constraints, decision ledger and testable acceptance cases. Propose technology only when relevant. Do not lock unresolved assumptions. For PRD-only requests, stop after delivering the document and open decisions.

Silently translate the user's plain-language concept into solid software architecture without forcing them to ask for it:

- Mobile-first responsive layouts and complete UI states (`Default`, `Loading`, `Empty`, `Error`, `Success`) on every page.
- Dual input validation (friendly form messages on screen + strict server validation), role/auth checks on protected actions, and secrets kept outside source control with only placeholders in `.env.example`.
- Typed adapter boundary separating mock UI data from database queries so Frontend-First testing works cleanly.

Draft `PRD.md` starting with **Section 0 (Plain-Language Product Summary)** so non-technical users can verify the product behavior at a glance, followed by the structured technical specifications.

**Checkpoint Gate 0 - PRD Lock:**

- Stop right after presenting `PRD.md`.
- Ask the user for a quick `"lanjut"` (or any final tweaks) before slicing into coding tasks. Catching changes here prevents broken code later.

Map guided build to A, full pack to B and both to C.

### Stage 3: Slice into Frontend-First `Phase x Layer` Tasks (`TASKS.md`)

After `PRD.md` is approved, generate `TASKS.md` following the template in `references/artifact-templates.md`.

Follow two strict slicing principles:

1. **Page-Ordered Phases:**
   - `Phase 0 - Foundation & App Shell`: Theme tokens, responsive navigation shell, route skeleton, and typed mock data store.
   - `Phase 1..N - Feature Screens`: Ordered along the primary user journey (most important screen first, admin/secondary screens next).

2. **Frontend-First Layers inside Every Phase:**
   - `Layer FE (Interactive UI & Mock Data)`: Build the full visual interface, interactions, validation messages, and empty/loading states backed by typed mock adapters first. This lets the user see and test how the screen feels before touching the database.
   - `Layer BE (Database, API & Real Saving)`: Only after `Layer FE` for that phase is approved, create database tables/migrations, server logic, and connect the UI to real persistent data.

**Atomic Task Sizing:**

- Give every task a clear ID (`P0-FE-01`, `P1-FE-01`, `P1-BE-01`) scoped to **1-4 files**.
- Write a concrete **Verify** check for every task.
- Place a `[CHECKPOINT GATE]` at every `Layer FE -> Layer BE` transition and every `Phase -> Phase` boundary.

### Stage 4: Deliver Blueprint Pack or Prepare Task 1

Based on the user's chosen delivery mode:

- **Opsi B (Spec Pack Export) or Opsi C (Hybrid):** Generate all four synchronized files (`PRD.md`, `TASKS.md`, `AGENTS.md`, `PROJECT_MEMORY.md`). Save them via MCP Project Memory tools, local workspace file tools, downloadable files, or clean copy-ready Markdown blocks depending on what the current environment supports.
- **Checkpoint Gate 1 - Plan Lock (for Opsi A and Opsi C):** Show the clear phase roadmap, highlight the first task (`P0-FE-01`), and wait for the user to reply `"lanjut"` before writing application code.

### Stage 5: One-Task-per-Loop Execution & Checkpoint Gates

When building the app in **Opsi A** or **Opsi C**, enforce strict context discipline:

1. **One Atomic Task per Turn:** Execute **only one Task ID** per response. Never combine multiple tasks or write database/API code while inside `Layer FE`.
2. **Complete, Runnable Code:** Write full, production-clean files with zero `// TODO` placeholders or skipped sections. Use interactive UI preview capabilities when available in the host environment so users can see and click the UI directly.
3. **Locked Stack Discipline:** Stick strictly to the packages and folder structure defined in `PRD.md` and `PROJECT_MEMORY.md`.
4. **Sync Project Memory:** After each task, update `TASKS.md` (`[x]`) and `PROJECT_MEMORY.md` (active pointer, files created, decisions) via MCP tools or workspace files.
5. **Clear Loop Summary:** End each task turn with:
   - Completed Task ID and plain-language explanation of what was built.
   - Files created or updated.
   - Simple steps for the user to try/verify it.
   - Next Task ID in the queue.
6. **Hard Stop at Checkpoint Gates:**
   - Whenever finishing the final task of a **Layer** (`Layer FE -> Layer BE`) or finishing a **Phase**, **STOP completely**.
   - Give a short, non-technical checklist of what the user should test on screen, and wait for `"lanjut"` (or revision notes) before moving across the gate.

## Delivery limits

For chat-only sessions, provide copy-ready documents and checks. Never claim execution, persistence or deployment without evidence. Before a production recommendation record actual test results, remaining risks, migration, backup, rollback, monitoring and operating cost assumptions. A UI preview does not prove persistence or permissions.
