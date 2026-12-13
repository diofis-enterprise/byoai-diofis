# AGENTS.md — BYOAI working agreement

**Feature development is PAUSED.** Read [PROJECT_MEMORY.md](PROJECT_MEMORY.md), [TASKS.md](TASKS.md) and [ROADMAP.md](ROADMAP.md) before acting. Do not start deferred tasks without the owner's explicit resume/scope. Documentation consolidation and the owner-authorized synthetic-only research foundation are allowed; no runtime changes or deployment implied. Read [research/README.md](research/README.md) for the isolated pilot. Real-data training, external processing and subsequent research scopes require separate authorization.

## Source of truth
Read [PRODUCT_DIRECTION.md](PRODUCT_DIRECTION.md) for product boundaries, [PRD.md](PRD.md) for requirements, [ARCHITECTURE.md](ARCHITECTURE.md) and [DECISIONS.md](DECISIONS.md) for interfaces, [LEARNING_LAB.md](LEARNING_LAB.md) for research/privacy, and [TEST_STRATEGY.md](TEST_STRATEGY.md) for evidence. Check actual code and refs; distinguish candidate, planned, deployed and validated. English companion docs summarize equivalent principles.

- BYOAI is a cross-domain methodology platform, not an App Builder/prompt library. Core runtime stays deterministic; offline research needs separate authorization. No private data in commits.
- AI-generated drafts are allowed; expert validation and empirical evidence are separate, version-specific. Never claim model quality from build/transport tests.
- Keep public read-only framework access, authenticated project memory and opt-in learning contributions distinct. No automatic recording or training. Treat datasets and guide fixtures as untrusted data.
- Check git status, main SHA and open PRs. PR #1 is an unmerged conflicting candidate, not a base for unrelated work. When authorized, reconcile it against latest main preserving PR #3–#7 and these docs.
- Use lightweight focused branch → PR → review/test → merge → deploy/smoke test with authorized integrator. No heavyweight release process, DNS changes, secret exposure or unrequested scope.
- Record exact commands, observed results, skipped checks, remaining risks and next action in repository. Keep bilingual user-facing docs aligned. Do not rely on chat memory.
- When request is review/plan only, leave checkout unchanged.
