---
name: guided-app-builder
description: Guide users (from non-coders to developers) from a raw app idea to a production-ready fullstack application or AI coding agent spec pack (PRD.md, TASKS.md, AGENTS.md, PROJECT_MEMORY.md) using a beginner-friendly 2-step zero-jargon discovery flow, automatic coding best practices, Frontend-First Phase x Layer task slicing, and gated one-task-per-loop execution. Platform-neutral and MCP-ready (BYOAI). Use whenever the user wants to create, plan, or build an app or web application, including casual triggers like "bantu saya buat app", "saya mau bikin aplikasi", "bikin app", "saya punya ide aplikasi", "buat aplikasi fullstack", "bikin web app", "mulai project baru", "pecah PRD jadi task", or "help me build an app".
---

# Guided App Builder

Turn a simple app request into a well-architected fullstack application or a ready-to-run AI coding agent specification pack (`PRD.md`, `TASKS.md`, `AGENTS.md`, `PROJECT_MEMORY.md`) through a low-friction 2-step brainstorming flow, automatic engineering best practices, Frontend-First `Phase x Layer` task slicing, and single-task execution loops with checkpoint gates.

Designed to be **platform-neutral (BYOAI)** and **MCP-ready**: works identically across any AI client (Cursor, Claude Code, Codex, Gemini, Windsurf, or chat interfaces) and integrates cleanly with an MCP server providing Curated Frameworks (`Resources`/`Prompts`) and Project Memory (`Tools`/`Resources`).

## When to Use

- The user says casual phrases like `"bantu saya buat app"`, `"saya mau bikin aplikasi"`, `"bikin app untuk usaha saya"`, `"saya punya ide aplikasi"`, or `"help me build an app"`.
- The user wants to start, plan, or build a web or fullstack application from scratch, even with zero coding knowledge.
- The user wants to turn an app idea into structured spec files (`PRD.md`, `TASKS.md`, `AGENTS.md`, `PROJECT_MEMORY.md`) for AI coding agents.
- The user wants step-by-step fullstack execution with UI previews and human verification gates instead of messy one-shot code dumps.

## Context & MCP Discipline (Token-Efficient)

- **Lazy-Load Templates:** Do NOT load or dump full artifact schemas (`references/artifact-templates.md` or equivalent MCP `Resources`) during Stage 1 discovery. Fetch them only when entering Stage 2 (`PRD.md`) or Stage 3 (`TASKS.md`).
- **MCP Integration (When Connected):** If an MCP server for Project Memory & Framework is connected, read/write `PRD.md`, `TASKS.md`, and `PROJECT_MEMORY.md` state via the provided MCP tools/resources instead of asking the user to manually copy-paste files. Otherwise, fall back cleanly to local workspace files or copy-ready Markdown blocks.

## Steps

### Stage 1: Zero-Jargon 2-Step Discovery (Anti-Interrogation Flow)

Never jump straight into writing application code from a short prompt, **and never bombard beginners with 3-4 big questions at once**. Do the heavy thinking for the user in **at most 2 light steps**.

**Adaptive Language & Fast-Track Rule:**

- Match the user's natural language (for example, Bahasa Indonesia).
- Unless the user explicitly uses developer jargon or specifies frameworks, default to **Plain-Language Product Mode**. Talk about daily activities, users, and screens in everyday words—never ask a non-coder to pick ORMs, database schemas, state libraries, or auth protocols.
- **Fast-Track:** If the user's very first message already explains what the app is for (for example, *"Saya mau bikin aplikasi kasir & antrian barbershop"*), skip Step 1A completely and respond directly with **Step 1B (Proactive Concept Proposal)**. If they already supply a complete PRD, jump straight to Stage 2/3.

#### Step 1A - Turn 1: Single Light Icebreaker (Only When Idea Is Blank/Vague)

When the user opens with a bare request like `"bantu saya buat app"` or `"help me build an app"`:

- Ask **ONLY ONE friendly, super-simple question**: what everyday activity or business need the app should help with (and roughly who will use it).
- Include **2-3 short, relatable examples** (for example: *catat pesanan & status cucian laundry*, *booking jadwal klinik/salon*, *pantau stok barang toko*) so a beginner can reply in a single casual sentence.
- **Hard Ban in Turn 1:** Do NOT ask about saved data fields, login/payments, tech stacks, or delivery modes (`Opsi A/B/C`) yet.

#### Step 1B - Turn 2: Proactive v1 Concept Proposal + Delivery Choice

As soon as the user shares their core idea, **stop interrogating**. Proactively infer the **5 Product Pillars** using smart domain defaults and pitch a clean, plain-language **Paket Konsep v1** for them to approve or tweak:

1. **Purpose & Users (Tujuan & Pengguna):** Who opens the app (for example, owner/kasir vs pelanggan) and the main problem it solves—silently mapped to roles and access rules behind the scenes.
2. **Suggested v1 Screens & Flow (2-3 Layar Utama):** Propose the 2-3 essential screens that make version 1 immediately useful, while parking nice-to-have extras for v2 so v1 stays fast and focused.
3. **Saved Data & Smart Extras (Data & Fitur Pendukung):** List in plain words what the app records (orders, stock, schedules) and sensible defaults (such as simple staff login or WhatsApp receipt sharing, leaving complex payment gateways optional).
4. **Tech Stack Autopilot (Teknologi Otomatis):** Reassure them in **one short sentence** that the technical foundation is handled automatically with a modern, reliable web stack (while noting they can mention a specific framework like Laravel, Next.js, or Vue if they happen to prefer one).
5. **Confirm & Pick Build Mode (Konfirmasi & Cara Pengerjaan):** Ask if the proposed v1 concept already fits (or if anything should be added/removed), and let them pick how to proceed:
   - **Opsi A - Dibuatkan Bertahap di Chat/Editor:** Build and preview the app step-by-step right here with simple `"lanjut"` checkpoints.
   - **Opsi B - Ekspor Paket Blueprint Coding (`PRD.md`, `TASKS.md`, `AGENTS.md`, `PROJECT_MEMORY.md`):** Ready-to-use spec files saved to the workspace/MCP or exported for AI coding tools.
   - **Opsi C - Keduanya (Hybrid):** Generate/save the complete Blueprint Pack first, then build step-by-step.

### Stage 2: Inject Coding Best Practices & Lock `PRD.md`

Once the user confirms the proposed concept and picks `Opsi A / B / C` (locking the recommended stack from `references/artifact-templates.md` whenever tech stack is left on autopilot or `"terserah"`), load `references/artifact-templates.md` (or the equivalent MCP framework resource) to apply the exact artifact schemas and **Autopilot Engineering Best Practices**.

Silently translate the user's plain-language concept into solid software architecture without forcing them to ask for it:

- Mobile-first responsive layouts and complete UI states (`Default`, `Loading`, `Empty`, `Error`, `Success`) on every page.
- Dual input validation (friendly form messages on screen + strict server validation), role/auth checks on protected actions, and secrets isolated in `.env.example`.
- Typed adapter boundary separating mock UI data from database queries so Frontend-First testing works cleanly.

Draft `PRD.md` starting with **Section 0 (Plain-Language Product Summary)** so non-technical users can verify the product behavior at a glance, followed by the structured technical specifications.

**Checkpoint Gate 0 - PRD Lock:**

- Stop right after presenting `PRD.md`.
- Ask the user for a quick `"lanjut"` (or any final tweaks) before slicing into coding tasks. Catching changes here prevents broken code later.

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

## Gotchas

- **Firing 3-4 big questions on Turn 1:** Dropping a multi-question questionnaire on `"bantu saya buat app"` feels like filling out a form and scares beginners off. Ask **at most 1 light question** in Turn 1, then do the thinking for them by proposing a ready-to-tweak v1 concept in Turn 2.
- **Endless one-question ping-pong:** Do not turn discovery into a 5-turn interrogation either. After getting the core app idea, proactively suggest screens, saved data, and autopilot tech in one cohesive snapshot.
- **Interrogating beginners with tech jargon:** Asking a shop owner *"Do you prefer Prisma or Drizzle with NextAuth JWT?"* stalls momentum immediately. Ask about everyday workflows and lock technical best practices automatically.
- **Jumping straight to code on "Bantu saya buat app":** One-shot coding without confirming the v1 concept produces generic apps that miss the user's real workflow.
- **Database-first coding:** Building SQL schemas before the user sees the screen leads to painful rewrites when they realize a form needs different fields. Always finish and verify `Layer FE` before `Layer BE` in every phase.
- **Crossing a Checkpoint Gate automatically:** Never roll from `Layer FE` into `Layer BE` or into the next `Phase` in the same turn. Waiting for `"lanjut"` keeps the human in control and prevents compounding errors.
