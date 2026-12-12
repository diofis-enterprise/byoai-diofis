# BYOAI architecture at the handoff

| Boundary | Current implementation | Verification |
| --- | --- | --- |
| Public module package | skills/<slug>/SKILL.md, optional references and shortcuts | [Module contract](MODULE_SPEC.md) |
| Ordinary chat | studio/build.mjs embeds selected public guides into studio/template.html to produce docs/studio.html. The person copies text to a chosen AI and brings a draft back. | node studio/build.mjs --check and studio/check-browser.mjs |
| MCP client | Client invokes prompts, reads resources and runs its own model. Server returns instructions and project state. | check.mjs |
| Local service | src/server.ts loads modules at startup, handles POST /mcp with a stateless transport per request and GET /health on loopback. | bash test.sh |
| Persistence | SQLite projects table keyed by owner and project ID. State contains documents, decisions and event log. Active task is derived from TASKS text. | Cross-owner and checkpoint checks in check.mjs |

## Data flow

A public reader discovers names via skill://catalog and requests one guide. Authoring prompts carry the editor instructions and, for revisions, the selected source. The client performs the interview. A local key enables private tools. Each request checks the configured keys and derives owner identity from the authorization header. Changing a key changes that identity. Back up and test migration before designing rotation.

Personal Studio drafts stay in the page until copied or downloaded. External AI and GitHub receive only what the person chooses to send. The public Studio build includes an explicit list of guides. Local MCP scans all installed module folders, so keep private modules out of shared deployments. Run baseline checks only with trusted checkout contents and disposable data.

## Planned boundaries

Remote authentication, moderation, versioned publication, reproducible container installs, stdio, automated module composition and cross-host restore remain roadmap items. Keep the service on loopback for this exercise. A static Pages deployment only serves docs/. A public service needs its own deployment review. See [decision record](DECISIONS.md).
