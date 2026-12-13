# BYOAI roadmap — checkpoint and sequencing

[Direction](PRODUCT_DIRECTION.md) · [PRD](PRD.md) · [Decisions](DECISIONS.md) · [Task queue](TASKS.md)

**PAUSED — owner requested a feature checkpoint on 2026-12-13.** Documentation consolidation and a narrowly authorized offline synthetic research foundation are the only exceptions. Reported production baseline PR #7, `355048e`. Do not treat candidate features as deployed. No new implementation until owner resumes.

| Area | Status | Evidence / remaining work |
|---|---|---|
| Website, bilingual branding and favicon | Deployed | PR #2–#4; browser favicon works, Google refresh not independently confirmed |
| Remote MCP public tools & CORS | Deployed | PR #5, real Gemini list_skills/get_skill success; broader client tests pending |
| Adaptive App Builder | Deployed, quality pending | PR #6; D01–D08 cases, test.sh pass reported; full comparative interviews not reviewed |
| Learning Lab Phase 1 | Deployed, real contribution pending | PR #7; consent, isolation, UI, expiry, JSONL export tested with synthetic data; no actual corpus assessment |
| Multidomain memory & fleet-downtime | Candidate only | PR #1 `953abcea`, open/conflicting; reconcile against current main before integration |
| Expert Studio & improve_module | Candidate only | PR #1 prototype tested on its old branch; no production publication workflow |
| Module standards and composition | Partial / planned | M1 current; proposed M2/M3 in MODULE_SPEC.md; validator, visibility, composition and compatibility pending |
| Evaluation Engine | Synthetic foundation candidate | Framework/process/output rubric, synthetic cases, paired runs, calibration, human evidence and failure taxonomy |
| Offline research / optional ML | Synthetic-only pilot candidate; real data gated | Curated dataset, provenance, consent and baseline required; no automatic model training or framework writes |
| Self-host portability / identity / governance | Partial / planned | Node local setup; reproducible installs, key lifecycle, deletion/export/restore, quotas, licenses, moderation |
| Community / expansion | Deferred | Rights, privacy, evidence, non-coding submission, peer review and rollout |

## Research foundation exception
Owner authorized a synthetic-only, offline pilot on 2026-12-13. See [research/README.md](research/README.md) and [baseline](research/BASELINE.md). No runtime, real-data training, actual AI execution, or other deferred work authorized. Review/merge and rerun the isolated tests before marking the foundation accepted.

## Resume order (not active work)
1. Review current main and reconcile PR #1 deliberately, preserving PR #3–#7, current bilingual content and consolidated docs. Split candidate work if needed. Do not restore old starter or overwrite Learning Lab.
2. Establish reproducible behavioral evaluation (D01–D08, paired runs, fixed synthetic answers, separate process/output scores). Collect real voluntary contributions and review provenance. Define version/quality evidence and rubric before catalog expansion.
3. Mature module validator/metadata, privacy/visibility and non-coding expert contribution. Resolve licensing and moderation; verify general-purpose operation without App Builder.
4. Build optional composition, portable memory/self-host, client compatibility and community features according to evidence and owner priorities.
5. Research/ML only after data suitability, consent scope, rubric and baseline are established. Test hypotheses offline; human review, PR and regression before release.

Historical ten-phase candidate roadmap and detailed P2/P3 tasks remain at [PR #1 tree](https://github.com/diofis-enterprise/byoai-diofis/tree/953abcea92d2ac8d484a0aa20e1cc5902aeed156). Its Pages rollout assumptions and active pointer are superseded; preserve useful tasks during reconciliation, not the old sequence wholesale.
