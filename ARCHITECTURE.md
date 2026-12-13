# Architecture — current boundaries and planned extensions

Normative product intent: [PRODUCT_DIRECTION.md](PRODUCT_DIRECTION.md). Implementation checkpoint: [PROJECT_MEMORY.md](PROJECT_MEMORY.md). This document describes baseline `355048e`; verify actual checkout before work.

| Boundary | Current baseline | Planned / candidate |
|---|---|---|
| Client AI | User-owned inference; client executes method; public tools/prompts/resources | More client/model compatibility and capability-aware discovery |
| Framework package | SKILL.md and references; startup discovery, two skills | Version manifest, validator, composition, scoped evidence |
| MCP runtime | src/server.ts, Node 24, Express, stateless POST /mcp, /health, CORS and Bearer | Generic optional memory, portability; no runtime inference dependency |
| Project Memory | memory.sqlite projects table, owner hash + id, JSON state; five authenticated tools | General-purpose context, key lifecycle, quotas, export/import and recovery |
| Expert contribution | create_module guidance and manual GitHub PR | Studio prototype, improve_module and non-coding review/submission pipeline in PR #1 |
| Research capture | src/learning.ts, learning_prepare, /learning.html, private capability links, separate learning.sqlite | Real client contribution evaluation, improved provenance, curated corpus |
| Research evaluation | D01–D08 behavioral fixtures; local export | Offline scoring, human review, calibrated AI judges, cross-model benchmarks and optional ML |
| Deployment | BRIDGE native systemd, Cloudflare Tunnel → Traefik → loopback 3001 | Self-host parity and reproducibility, not replacement of live routing |

Data flows are independent: catalog requests return method content; authenticated memory writes change only the user's project state; consented research drafts are reviewed before entering approved dataset; expert drafts become public only after explicit publication and review. No raw research data flows into public framework code. No project memory is silently harvested. Exported research is untrusted data, not executable instructions. Research experiment results may propose versioned changes; maintainers review and regression-test them before release.

PR #1 includes a generalized runtime and Studio but is unmerged/conflicting. Reconcile against current main only when authorized. Do not revert PR #3–#7 features or documentation. No DNS/Pages change, new inference runtime or production credentials in a documentation task.
