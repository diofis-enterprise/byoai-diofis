# BYOAI engineering checkpoint (not end-user project memory)

- **State:** PAUSED — feature development. Documentation consolidation and a narrow synthetic-only research foundation authorized; no new runtime work.
- **Active pointer:** none for runtime; RES-FOUNDATION candidate review pending. [TASKS.md](TASKS.md) lists deferred resume work.
- **Checkpoint date:** 2026-12-13.
- **Production baseline reported by BRIDGE integrator:** `355048e3e41b00b9a37b0757b145f6199fa2604e` (PR #7), atlas `97398f1`. GitHub main was verified at this SHA before documentation consolidation. This is runtime baseline, not necessarily current documentation head; fetch refs before work.
- **Production:** https://byoai.biz.id/ and /id/, /mcp, /health, /learning.html. Node 24 on BRIDGE, no DNS change. Two skills; 6 anonymous tools with Learning Lab enabled, 11 with valid Bearer; 7 prompts and 7 resources reported.
- **Evidence:** PR #5 CORS/transport and actual Gemini list_skills/get_skill; PR #6 adaptive content and integration tests; PR #7 build/API/browser/expiry/export/privacy smoke tests using synthetic data, zero residual test rows at deployment. These are integrator reports, not independent retests here.
- **Unknown:** Full adaptive interview results, quality scores, real contribution flow, actual current dataset count, broader client compatibility, Google icon refresh. Do not infer them.
- **PR #1:** open/conflicting, head `953abcea92d2ac8d484a0aa20e1cc5902aeed156`. Preserve candidate Studio, fleet-downtime, generic memory, module validator/metadata intentions. Do not merge while paused.
- **Source of truth:** PRODUCT_DIRECTION.md → PRD.md → ARCHITECTURE.md/DECISIONS.md → ROADMAP.md/TASKS.md; LEARNING_LAB.md governs current capture; TEST_STRATEGY.md governs evidence. Read actual code for live contracts.
- **Next when explicitly resumed:** review PR #1 reconciliation and prioritize reproducible framework/process/output evaluation. No agent should require prior chat context.

## Research foundation handoff — 2026-12-13
- Based on documentation head f9ebda07450681fd17b98756d8b098f340e840ca; production runtime remains 355048e.
- See [research/README.md](research/README.md), [baseline](research/BASELINE.md) and [data contract](research/DATA_CONTRACT.md). Local synthetic test: 3 passed; dummy 0.50, tree 0.75 balanced accuracy; no real AI runs or real data. Integrator fresh checkout/install/rerun pending.
- Scope ends after review of offline pilot. No production deployment, PR #1 merge, private-data training, or further feature authorization.

Update this file with actual revision, scope, commands/results, remaining risks, and next pointer in each future checkpoint. Keep private data out of Git.
