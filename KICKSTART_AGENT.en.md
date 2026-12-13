# KICKSTART_AGENT — agent orientation
[Bahasa Indonesia](KICKSTART_AGENT.md) | English

This is not a rebuild instruction. BYOAI is deployed and **feature work is PAUSED**. Read [AGENTS.md](AGENTS.md), [PROJECT_MEMORY.md](PROJECT_MEMORY.md), [PRODUCT_DIRECTION.en.md](PRODUCT_DIRECTION.en.md), [PRD.en.md](PRD.en.md), [ROADMAP.md](ROADMAP.md), [TASKS.md](TASKS.md) and [TEST_STRATEGY.md](TEST_STRATEGY.md). Check current main and open PRs. Report status, task boundaries and evidence; do not code/deploy until authorized.

Actual runtime: Node 24, strict TypeScript, Express, node:sqlite. Use npm ci and bash test.sh for authorized implementation work. BRIDGE/Traefik/Cloudflare already serve production; [deployment](deploy/README.md). Do not change DNS, Pages or credentials. PR #1 is an unmerged conflicting candidate, not the active baseline. Preserve PR #3–#7. The [historical starter](https://github.com/diofis-enterprise/byoai-diofis/blob/355048e3e41b00b9a37b0757b145f6199fa2604e/KICKSTART_AGENT.en.md) remains available.
