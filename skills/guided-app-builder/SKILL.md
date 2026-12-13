---
name: guided-app-builder
description: Guide everyday users and developers from an app idea through adaptive, plain-language product interviews, reviewable PRDs or optional coding plans and execution. Ask one high-impact question at a time, validate business rules and distinguish confirmed decisions from assumptions. Supports PRD-only and existing applications, platform-neutral MCP clients, and optional gated frontend-first implementation.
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
- **MCP Integration (When Connected):** If authorized Project Memory tools are available, read/write `PRD.md`, `TASKS.md`, and `PROJECT_MEMORY.md` state via the provided MCP tools/resources instead of asking the user to manually copy-paste files. Otherwise, fall back cleanly to conversation context, available local workspace files or copy-ready Markdown blocks.

## Optional Learning Lab contribution

Do not record or send conversations by default. If learning_prepare is available, offer voluntary contribution once at a natural checkpoint (not as a barrier to discovery), or when the user requests it. Follow references/learning-contribution.md: explicit consent, redacted visible transcript preview, temporary draft, and user-controlled browser approval/deletion. Connector permission is not research consent. Never send sensitive data or hidden reasoning. Continue normally if declined or unavailable. No claim that the full conversation is captured.

## Steps

### Stage 1: Adaptive discovery (interview before specification)

**Start here for a new app idea.** If the user asks to be guided, the next answer is an interview turn, not a complete product concept, PRD, screen list, or A/B/C delivery menu. Read this skill before answering. Use the user's language. One consequential question per turn; explain it in everyday language and offer two or three contextual possibilities plus room for another answer. Do not force a fixed questionnaire or require the user to know technical terms.

#### Interview loop

1. Restate the goal briefly. If vague, clarify the activity. If a domain is named but the workflow or actor is not, ask the highest-impact unresolved question before suggesting screens, roles or technology. If the user already supplied an answer, do not ask it again. Do not treat a domain label as a complete requirement.
2. Keep a lightweight decision ledger (ID, evidence, impact, status: confirmed / suggested / unknown / conflicting). User statements are evidence; AI proposals are not confirmed decisions. Track the ledger in conversation when memory tools are unavailable. Do not expose an unwieldy ledger every turn; show a concise recap when useful.
3. Choose the next question by impact on money, authorization, data integrity, core workflow and cost of reversal. Ask only if the answer changes a consequential decision. Use examples and explain the practical consequence, not jargon. Infer reversible visual defaults and label them; do not infer business rules that move money or grant permissions.
4. Follow a real workflow from trigger to completion. Identify actor, handoff, business rules, data, existing systems, failure/recovery and operating constraints only where relevant. Reuse authorized existing infrastructure; do not assume a greenfield project, invent integrations or select a provider. If another domain skill is available, retrieve its rules and identify their scope; never claim automatic coverage.
5. Replay one normal and one relevant failure case in plain language. Check the outcome with the user. Present an incremental concept summary only when the core journey is understood. Keep unresolved decisions visible. Two light turns can establish the idea; they are not a deadline for completing discovery.
6. Offer a reviewable concept and PRD when sufficiently understood. If the user explicitly asks for a quick draft, give a provisional draft with unknowns and clear assumptions rather than blocking. If they request PRD only, deliver it without forcing build mode, coding, or a four-file pack. Do not mark affected scope ready for implementation until high-impact decisions are resolved. Reopen only affected approvals when a decision changes.

#### Examples: branch on the answer, not the app name

- **PPOB / pulsa / paket data:** If only the domain is known, ask whether the main users are customers buying for themselves or outlet/reseller operators serving other people (or both). If outlet/reseller, explore how money is collected or balance is funded before pricing, provider integration and transaction status. If direct customer, explore how they pay and receive delivery. Only then clarify provider arrangements, authorization, duplicate requests, pending transactions, retries, refunds/reversals and reconciliation as relevant. Never assume direct consumer checkout, a named supplier, admin pricing rules, or that payments can be deferred. For money-moving flows, replay a debit followed by a provider timeout and clarify how the operator avoids charging twice.
- **Bookings:** Ask who manages availability and whether reservations can overlap; follow the answer to cancellation and rescheduling rules.
- **Cashier with shifts:** Ask who may reverse a paid sale after a shift closes; follow the answer to refunds, inventory, receipts and audit.
- **Read-only production report:** Clarify metric, period and source; skip payment and checkout questions. Distinguish observed results from estimates.
- **Existing app:** Ask what is changing and inspect authorized existing context before proposing new tables, routes or stack.

A good first reply to "sebuah aplikasi ppob pulsa paket data" in an active guided interview is: "Aplikasi ini nantinya lebih ditujukan untuk pelanggan yang membeli pulsa sendiri, pemilik konter yang melayani pembeli, atau keduanya? Ini menentukan bagaimana transaksi dan pembayaran akan berjalan." Do not produce a full concept after that one sentence. The wording is illustrative, not a required script; other high-impact questions are valid when the user has already supplied the customer model.

#### Concept review and handoff

Separate confirmed requirements, suggested defaults and open decisions. Summarize the primary journey, actors, scope, business rules and normal/failure example. Ask the user to correct the summary before treating it as approved. Keep discovery and PRD usable in ordinary chat and free MCP clients: use public read-only tools to fetch skill/reference content; private project memory is optional and requires authorization. If memory tools are not exposed, maintain context in chat and offer copy-ready documents. Never pretend to build, save, preview or deploy in a client without those capabilities.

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

Only offer build modes after concept refinement when relevant to the user's goal and client capabilities. Map guided build to A, full pack to B and both to C.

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
