# Spec-Driven Artifact Templates & Engineering Defaults

Use these schemas when generating `PRD.md`, `TASKS.md`, `AGENTS.md`, and `PROJECT_MEMORY.md`. Match the user's language for narrative content while keeping Task IDs and structural headers consistent so AI coding agents parse them reliably.

## Autopilot Engineering Best Practices (Injected Automatically)

Use these engineering defaults as proposals for implementation, only after the product rules are understood. Reuse existing infrastructure where applicable. A PRD-only request may remain technology-neutral; unresolved high-impact decisions must stay open.

- **Suggested Web Fullstack Stack (only for a confirmed greenfield build when appropriate):** Next.js (App Router) + TypeScript (`strict: true`) + Tailwind CSS + shadcn/ui + Drizzle ORM or Prisma + PostgreSQL (or Supabase).
- **UI Completeness & Responsiveness:** Mobile-first responsive layouts; every data-driven screen includes `Default`, `Loading`, `Empty`, `Error`, and `Success` feedback states.
- **Adapter Pattern for Frontend-First Slicing:** Build `Layer FE` against typed mock data adapters (`src/lib/adapters/mock/*`) that share the exact TypeScript interface later implemented by `Layer BE` (`src/lib/adapters/db/*`), enabling clean UI testing without refactoring components later.
- **Validation & Security Defaults:** Dual validation (client form feedback + server schema validation via Zod or framework equivalent), role/session checks on every protected route and mutation, parameterized queries via ORM, and secrets isolated in `.env` with a committed `.env.example`.
- **Code Hygiene:** Small modular components, descriptive naming, zero `// TODO` truncation, and strict adherence to locked packages.

---

## 1. `PRD.md` Template (Single Source of Truth)

```markdown
# PRD: <Project Name>

## 0. Plain-Language Product Summary (Ringkasan Mudah)
- **What We Are Building:** <1-2 plain sentences describing the app in everyday terms>
- **Who Uses It:** <Plain list of user types and what each person does>
- **Main Flow (Start to Finish):** <Step 1 -> Step 2 -> Step 3 in non-technical words>

## 1. Product Overview & MVP Goal
- **Problem Statement:** <Core pain point solved>
- **MVP Success Outcome:** <Concrete end-to-end result achieved in v1>

## 2. User Roles & Access Rules
| Role | Allowed Actions | Restricted From |
| --- | --- | --- |
| <Role 1> | <Capabilities> | <Boundaries> |

## 3. Technical constraints and stack (confirmed, proposed or deferred)
- **Frontend:** <Framework, TypeScript, styling, UI kit, form/validation>
- **Backend / API:** <Server actions or API routes, auth strategy>
- **Database & ORM:** <DB engine, ORM>
- **External Integrations:** <Payments, WhatsApp/email, file storage, or "None for MVP">

## 4. Page & Screen Map (Ordered by User Journey)
### 4.1 `<Route>` - <Page Name> (Phase <N>)
- **User Goal:** <What the user accomplishes here>
- **Required UI States:** Default, Loading, Empty, Error, Success
- **Components & Interactions:**
  - <Component / Action 1>
  - <Component / Action 2>

## 5. Core Data Entities
### `<EntityName>`
- `id`: <type>
- `<field>`: <type, constraints, relationship>

## 6. Business Rules & Built-In Engineering Standards
- <Business rule 1: exact calculation or workflow rule>
- <Validation & security: client + server schema validation, protected mutations, `.env.example`>
- <Responsive target: mobile-first + desktop support>

## 7. Decision ledger and operating constraints
- D1 | confirmed / suggested / unknown / conflicting | source | impact | owner
- Existing workflows, data migration, connectivity, accessibility, scale, cost and availability targets. Mark unknowns explicitly. Prefer existing infrastructure over new defaults.

## 8. Acceptance and delivery
- R1 | D1 | actor and rule | task ID once planned | acceptance test ID
- Given starting conditions, when the user acts, then specify observable results and data changes. Cover normal, failed and unauthorized actions where applicable. Include duplicate requests and recovery for transactions.
- List unresolved blockers, rollout, backup, rollback and success measurements. Distinguish planned tests from observed results.

## 9. Out of Scope for v1 (Saved for v2)
- <Deferred feature 1>
- <Deferred feature 2>
```

---

## 2. `TASKS.md` Template (`Phase x Layer`, Frontend-First)

```markdown
# TASKS: <Project Name>

Execution Rules:
1. Execute strictly top-to-bottom, ONE atomic task ID per loop.
2. Finish and verify all `FE` tasks in a phase (backed by typed mock adapters) before starting any `BE` task in that phase.
3. STOP completely at every `[CHECKPOINT GATE]` and wait for explicit user confirmation (`"lanjut"`).

---

For each task include requirement IDs, acceptance IDs, verification method and actual evidence when executed. Block work that depends on an unresolved decision.

## Phase 0: Foundation & App Shell

### Layer FE - Theme, Layout Shell & Typed Mock Store
- [ ] **P0-FE-01: Initialize project configuration & design tokens**
  - **Scope:** Set up base styling, typography, color tokens, and folder layout matching `PRD.md`.
  - **Target Files:** `<1-4 files>`
  - **Verify:** App starts without errors and renders base theme styles cleanly.

- [ ] **P0-FE-02: Build responsive navigation shell & typed mock adapters**
  - **Scope:** Create persistent mobile/desktop navigation shell for MVP routes and realistic typed mock data store.
  - **Target Files:** `<1-4 files>`
  - **Verify:** Every MVP menu item navigates smoothly on mobile and desktop viewports.

> **[CHECKPOINT GATE P0-FE]** Stop here. Guide the user in plain language to check the menu layout on desktop/mobile view. Wait for `"lanjut"` before starting Phase 1.

---

## Phase 1: <Primary Screen Name> (`<route>`)

### Layer FE - Interactive UI & States (Mock-Backed)
- [ ] **P1-FE-01: Build `<Screen Name>` main view with loading, empty, and error states**
  - **Depends On:** `P0-FE-02`
  - **Scope:** Render primary UI connected to the typed mock adapter, including state toggles.
  - **Target Files:** `<1-4 files>`
  - **Verify:** Screen displays realistic sample items and cleanly renders empty/loading states.

- [ ] **P1-FE-02: Add `<Form / Action>` flow & input validation feedback**
  - **Depends On:** `P1-FE-01`
  - **Scope:** Implement interactive create/update/filter flow updating mock state with clear error/success messages.
  - **Target Files:** `<1-4 files>`
  - **Verify:** Submitting valid data updates the screen immediately; invalid inputs show helpful messages.

> **[CHECKPOINT GATE P1-FE -> P1-BE]** Stop here. Ask the user to try the full Phase 1 screen flow visually before database work begins. Wait for `"lanjut"`.

### Layer BE - Database Schema, Validation & Real Persistence
- [ ] **P1-BE-01: Define database schema & migration for `<EntityName>`**
  - **Depends On:** `P1-FE-02` (approved UI data shape)
  - **Scope:** Create ORM schema, constraints, indexes, and seed data matching `PRD.md`.
  - **Target Files:** `<1-3 files>`
  - **Verify:** Typecheck passes and migration/schema push succeeds cleanly.

- [ ] **P1-BE-02: Implement server handlers & connect Phase 1 UI to real database**
  - **Depends On:** `P1-BE-01`
  - **Scope:** Build server-validated CRUD/business logic and switch Phase 1 UI from mock adapter to real database adapter.
  - **Target Files:** `<1-4 files>`
  - **Verify:** Data persists after page refresh and unauthorized/invalid requests are rejected safely.

> **[CHECKPOINT GATE P1-COMPLETE]** Stop here. Confirm Phase 1 works end-to-end with real saved data. Wait for `"lanjut"` before Phase 2.
```

---

## 3. `AGENTS.md` Template (AI Coding Agent Protocol)

```markdown
# AGENTS.md - Spec-Driven Coding Rules

You are building **<Project Name>**. Follow this protocol strictly to prevent context drift, broken imports, and unapproved scope changes.

## Source of Truth Order
1. `PRD.md` records product scope, pages, data shapes, security rules, and confirmed tech stack; unresolved decisions block affected implementation.
2. `TASKS.md` locks execution sequence (`Phase x Layer`, Frontend-First).
3. `PROJECT_MEMORY.md` tracks the active task pointer, conventions, and completed work.

## Mandatory Loop Rules
1. **Orient First:** Read `PROJECT_MEMORY.md` and pick ONLY the next unchecked task in `TASKS.md`.
2. **One Atomic Task per Loop:** Complete one Task ID per turn (1-4 files). Never bundle tasks or write backend code during a `Layer FE` task.
3. **Follow Locked Stack & Conventions:** Inspect existing files before adding new ones. Never add unapproved packages outside `PRD.md`.
4. **Production-Complete Code:** Write complete runnable code with client/server validation, proper error handling, and zero `// TODO` placeholders.
5. **Update Memory:** Verify typecheck/build, mark `[x]` in `TASKS.md`, and log new conventions or file paths in `PROJECT_MEMORY.md`.
6. **Respect Checkpoint Gates:** Stop immediately at every `[CHECKPOINT GATE]` (`FE -> BE` and `Phase -> Phase`), explain in simple terms how to test the result, and wait for `"lanjut"`.
```

---

## 4. `PROJECT_MEMORY.md` Template (Session Continuity)

```markdown
# PROJECT MEMORY: <Project Name>

## Active Pointer
- **Current Phase:** Phase 0 - Foundation & App Shell
- **Current Layer:** Layer FE
- **Next Task ID:** `P0-FE-01`
- **Last Approved Gate:** `Gate 0 - PRD Locked`

## Locked Conventions
- **Stack:** <Locked stack summary>
- **Adapter Paths:** Mock adapters in `<mock path>`, real DB adapters in `<db path>`
- **Environment Variables Required:** <List keys documented in `.env.example`>

## Decisions & Progress Log
- <YYYY-MM-DD>: Locked `PRD.md` and initialized `TASKS.md`.
```
