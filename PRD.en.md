# PRD — BYOAI methodology and knowledge platform
[Bahasa Indonesia](PRD.md) | English

[Vision](PRODUCT_VISION.en.md) · [Normative direction](PRODUCT_DIRECTION.en.md) · [Architecture](ARCHITECTURE.md) · [Roadmap](ROADMAP.md)

## 1. Product and actors
BYOAI distributes cross-domain methods for users' own AI, without a second model subscription. Users obtain goal-appropriate results; experts author/revise methods without coding; researchers evaluate empirical quality; maintainers publish reviewed versions. App Builder is optional. Free shared SaaS and independent self-hosting are distribution goals, model costs follow the chosen provider.

## 2. Requirements and baseline (production reported at 355048e)
| ID | Requirement | Status |
|---|---|---|
| R1 | Modular skill/reference catalog usable without project or key | Live, two skills |
| R2 | Adaptive discovery where relevant, rules, exceptions, open decisions, domain-appropriate output and PRD-only | Live for App Builder; behavioral evaluation pending |
| R3 | Optional owner-isolated project memory, general-purpose context | App-oriented memory live; generalization in PR #1 candidate |
| R4 | Private AI/expert drafting, voluntary reviewed publication with distribution rights | create_module guidance live; Studio, improve_module and expanded contribution flow not deployed |
| R5 | Opt-in Learning Lab capture, review, delete, retention, private export | Phase 1 reported deployed; actual contributed-session validation pending |
| R6 | Separate framework, process and output evaluation, cross-model benchmarks, versioned evidence | D01–D08 cases exist; evaluation engine and full benchmarks pending |
| R7 | Offline research and controlled revision, no auto-update or training under Phase 1 consent | Planned, separate permissions and evaluation needed |
| R8 | Portable distribution, public keyless access, private isolation, no runtime inference | Remote MCP works with Gemini; self-host parity and broader model coverage pending |

## 3. Current service contract
Node 24, strict TypeScript, Express, MCP SDK, Zod, gray-matter and node:sqlite. Native systemd on BRIDGE at loopback 127.0.0.1:3001, Cloudflare Tunnel → Traefik. English /, Indonesian /id/, /health. Canonical remote endpoint https://byoai.biz.id/mcp, stateless Streamable HTTP; optional unverified alias mcp.byoai.biz.id. POST, CORS OPTIONS 204, GET/DELETE 405; Host/Origin/Bearer validation. No DNS or Pages migration. [Deployment](deploy/README.md).

Catalog: skills/<slug>/SKILL.md (name, description) and optional references/*.md loaded at startup. Resources skill://catalog, skill://<slug>/SKILL.md, skill://<slug>/references/<file>. Public tools: list_skills, get_skill(name), get_reference(name,file), start_module(module_name,goal), create_module(field,outcome). The last two return guidance, not persistent edits. Prompts: list_skills, start_discovery(initial_idea), lock_prd(project_id), slice_tasks(project_id), run_next_task(project_id), create_module, start_module. Capability support varies by client. App Builder uses adaptive discovery, not a two-step cap.

Project memory: valid Bearer enables project_init(project_name,stack_mode,delivery_mode), project_save_artifact(project_id,artifact_type,content) with PRD/TASKS/AGENTS/MEMORY, project_get_context(project_id,scope) with pointer_only/current_phase/full, task_complete(project_id,task_id,files_changed,decision_note), gate_approve(project_id,gate_id). memory.sqlite projects table keyed by owner hash and id, JSON state. Private memory://projects/<id>/pointer, /prd, /tasks, /log resources; event log is not transcript. Key rotation needs migration design; generalization not released.

Learning Lab: when LEARNING_ENABLED=1, learning_prepare creates a temporary redacted draft with explicit consent; /learning.html manual import, review, submit and delete with private capability link. Separate learning.sqlite, 24h draft / 90d submission retention, local JSONL export of approved unexpired rows only. No automatic recording. Connector permission is not research consent. Capture-time framework fingerprint is not proof of historical execution version. No raw public dataset, training or auto-update. [Learning Lab](LEARNING_LAB.md).

## 4. Acceptance and non-goals
R1/R8: anonymous tools, CORS, client compatibility, removal of App Builder when generalization lands. R2/R6: D01–D08 and paired interviews, separate process/output scores and versioned evidence, not only protocol checks. R3: isolation, gates, portability, deletion, key rotation and restore before expansion. R4: non-coding author/revise/test/optional publish, moderation and rights. R5: consent, token/origin denial, expiry, deletion, export isolation and real client workflow. R7: authorized offline data, calibrated evaluators, recorded experiments, human review and PR. No runtime model dependency or automatic updates.

Not a new chatbot, model provider, exclusive app builder, automatic conversation recorder or prompt marketplace. Do not claim production readiness or expert validation without evidence. Feature development is paused until the owner resumes; see roadmap and checkpoint.
