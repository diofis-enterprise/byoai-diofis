# Product and architecture decisions

Normative [direction](PRODUCT_DIRECTION.md), status [PROJECT_MEMORY.md](PROJECT_MEMORY.md). These are product boundaries, not instructions to implement deferred work.

| ID | Decision | Consequence |
|---|---|---|
| D01 | BYOAI is cross-domain methodology, not App Builder or a prompt library. | Domain outputs and independent modules; no mandatory PRD or coding. |
| D02 | Users and experts bring their own AI; free shared access and independent self-hosting are goals. | Runtime deterministic, no paid inference dependency; offline research separately authorized. |
| D03 | AI may originate frameworks; expert review is optional for drafts, evidence required for validation claims. | Origin and version-scoped evidence separate. |
| D04 | Interviews adapt to consequential decisions; no fixed two-turn cap. | Open decisions explicit, PRD-only supported, no invented rules. |
| D05 | Private project memory is optional and separate from research. | No key for catalog; no automatic harvesting. Generic memory is not live yet. |
| D06 | Expert contribution and Learning Lab are independent paths. | Non-coding expert contribution; empirical evaluation also for AI-authored frameworks. |
| D07 | Learning Lab is opt-in, reviewable, deletable, bounded and private. | No passive recording or public raw data; Phase 1 consent does not authorize training. |
| D08 | Evaluate framework, process and output independently. | Protocol checks, model judgments and expert validation are different evidence; no automatic badges. |
| D09 | Research/ML only proposes revisions via offline experiments and reviewed PRs. | No automatic changes; separate governance and permissions before training/external processing. |
| D10 | Portable method does not imply identical behavior across models. | Record actual client, model, version and limits; cross-model evidence needed. |
| D11 | Preserve current BRIDGE deployment and MCP security. | No DNS/Pages migration, wildcard CORS, or bypass of Bearer isolation. |
| D12 | Feature pause at PR #7 baseline, docs consolidation only. | No runtime merge of PR #1; resume only on owner request. |

Unresolved: licensing/distribution rights and legacy module metadata, scope of expert moderation, self-host parity, general memory identity/portability, research consent for future ML, evidence rubric, capture-time versus execution-time provenance, dataset quota/retention and deletion of exported copies. Record changes to decisions with evidence and affected boundaries. Do not silently resolve them in code.
