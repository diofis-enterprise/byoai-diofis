# BYOAI (byoai.biz.id) — Open-Source Multi-Skill MCP Hub

[Bahasa Indonesia](README.md) | English

**Bring Your Own AI (BYOAI).** An open-source ecosystem of skills and frameworks based on the Model Context Protocol (MCP), helping non-coders, vibe coders and developers work in a structured way using the AI they already have, without a second subscription or server-side model token charges.

**A cross-domain methodology platform, not just App Builder.** AI and experts may create and improve methods; Learning Lab provides empirical evidence for framework, process and output evaluation. See [vision](PRODUCT_VISION.en.md), [direction](PRODUCT_DIRECTION.en.md), [roadmap](ROADMAP.md) and [checkpoint](PROJECT_MEMORY.md). Feature work is paused.

## Why BYOAI?

- **Zero server-side model token costs:** The MCP server runs deterministic logic for catalogs, templates and project memory. All core-service inference takes place in the user's client (Cursor, Claude Code, Windsurf, Codex, Gemini, etc.).
- **Context efficiency (lazy loading):** Load long templates only when needed.
- **Modular and open-source:** Contributors can add a skill under `skills/<skill-name>/`.

## Free SaaS — no server installation required

- Website and catalog: [byoai.biz.id](https://byoai.biz.id/).
- Remote MCP (Streamable HTTP): `https://byoai.biz.id/mcp`.
- Health check: [byoai.biz.id/health](https://byoai.biz.id/health).

Use an MCP-compatible AI client. Catalogs, prompts and framework tools do not require a key; project memory requires a key supplied by the operator. BYOAI does not charge for model tokens; model costs and limits depend on your AI provider. Self-hosting remains available.

The shared service uses Cloudflare Tunnel, Traefik and Node.js on BRIDGE; see the [deployment guide](deploy/README.md). The MCP subdomain is an optional alias, not the primary endpoint, and requires configuration and verification.

## Learning Lab (optional)

Voluntary redacted interview contributions for framework-quality research. No automatic recording. Review, approve or delete a contribution through its private link. See [Learning Lab](LEARNING_LAB.md).

## Local (self-hosted)

Use Node.js 24 and npm. Run from the repository root:

```sh
npm ci
npm run build
npm start
```

Check http://127.0.0.1:3001/health and connect a desktop client via Streamable HTTP at http://127.0.0.1:3001/mcp. The static catalog is in `docs/index.html`. The local server uses loopback; remote deployment uses host and Origin allowlists as documented in the deployment guide. Never expose the database publicly.

Without a token, catalog, prompts, read-only framework tools and optional Learning Lab contributions (if enabled) are available. For local project memory, copy `.env.example` to `.env` and set `API_KEY_OPTIONAL` to distinct long random keys for each user, separated by commas. Run `node --env-file=.env dist/server.js` and configure Bearer authorization in the client. SQLite identity is derived from the key hash, so rotation requires migration. Back up `data/` privately.

## For experts

Choose the `create_module` prompt with `field` and `outcome`. No coding is necessary. Use synthetic examples and check normal, boundary and incomplete-input cases. Submit `skills/<slug>/SKILL.md` and `references/cases.md` through a PR for expert and maintainer review. Avoid personal data and unauthorized material. After merge, restart the server to load modules. Update catalog cards in both `docs/index.html` and `docs/id/index.html`.

Use `list_skills` to choose a module, then `start_module` with `module_name` and `goal`. The app-specific workflow remains available through `start_discovery`. See [PRD](PRD.en.md) for the design. The initial implementation uses `node:sqlite` and one project state table. Run `bash test.sh` on Linux for integration tests with temporary data.
