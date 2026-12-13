# KICKSTART_AGENT — Build and deployment guide for AI agents

[Bahasa Indonesia](KICKSTART_AGENT.md) | English

This is the original starter guide for the BYOAI Multi-Skill MCP Hub (`https://byoai.biz.id/` and `https://byoai.biz.id/mcp`), based on [PRD](PRD.en.md) and the existing skills directory.

The shared service already has BRIDGE, Cloudflare Tunnel and Traefik deployment configuration in [deploy/README.md](deploy/README.md). Do not redeploy, change DNS or activate GitHub Pages based on this starter guide. Verify checkout, service status and authorization before production changes. Check the active task queue if present; the stages below describe the original build plan, not a request to repeat completed work.

## Mandatory principles

1. **Zero LLM calls on the server:** Do not install OpenAI, Anthropic or Gemini SDKs. Tools, resources and prompts must be deterministic.
2. **Automatic skill discovery:** Do not hardcode guided-app-builder. Discover subfolders at startup, parse SKILL.md frontmatter and expose references.
3. **Production-clean:** Use strict TypeScript, zod input validation and .env.example. Never commit secrets.

## Original implementation sequence

### Stage 1: Project initialization and dependencies

1. Initialize ESM/TypeScript package.json (original Node.js v20+ design; current deployment requires Node.js 24).
2. Original proposed dependencies: @modelcontextprotocol/sdk, zod, better-sqlite3, gray-matter and a lightweight HTTP framework such as Express or Hono. Inspect actual dependencies before making changes.
3. Create tsconfig.json and .env.example (PORT=3001, DATA_DIR=./data, API_KEY_OPTIONAL=).

### Stage 2: Skill discovery and frameworks

1. Original proposed loader: src/skills/loader.ts discovers skills/*/SKILL.md and references.
2. Register MCP resources: skill://catalog (names and descriptions only), skill://{skill_name}/SKILL.md and skill://{skill_name}/references/{filename}.
3. Register prompts from the PRD: list_skills, start_discovery, lock_prd, slice_tasks, run_next_task.

### Stage 3: Project memory and context

1. Original proposed SQLite layer: src/memory/db.ts for projects, artifacts and progress_logs isolated by user and project.
2. Register tools: project_init, project_save_artifact, project_get_context (pointer_only by default), task_complete (detect checkpoint gates), gate_approve.
3. Register memory resources at memory://projects/{project_id}/pointer, /prd, /tasks and /log.

### Stage 4: HTTP/SSE transport and health check

1. Expose Streamable HTTP / SSE at /mcp on PORT (default 3001).
2. Provide GET /health returning status and skills_loaded.
3. Serve the catalog in docs/index.html, showing active skills and MCP connection JSON. Keep English and Indonesian versions aligned.

### Stage 5: Verification and deployment

1. Run npm run build and require zero TypeScript errors.
2. Check curl http://localhost:3001/health and verify MCP resources and tools.
3. Use existing deployment configuration in deploy/ for the shared service; self-host alternatives do not replace production configuration.
4. Report deployment evidence, active endpoints and quick verification steps to the owner.
