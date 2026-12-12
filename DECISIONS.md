# Decision record

| ID | Decision | Reason and consequence |
| --- | --- | --- |
| D1 | Keep model inference on the user's client. | Users can reuse their existing AI. Plain chat needs a copyable guide and MCP clients need accessible prompts. Model costs and behavior vary. |
| D2 | Separate reusable skills from the service. | App Builder is a demonstration. Removing it must leave general projects and expert interviews usable. |
| D3 | Support private drafts before publication. | Practitioners need no code session. GitHub submission currently requires a separate deliberate action and an account. |
| D4 | Preserve local SQLite and loopback for the pilot. | Simple installation. Token rotation, public exposure and multi-user hosting require separate design and tests. |
| D5 | Measure interview quality before scaling the catalog. | Test equivalent cases and record wrong decisions, assumptions and user burden. Protocol success alone cannot certify expertise. |
| D6 | Separate origin from validation. | AI can draft a guide and practitioners can correct it. A changed decision needs new review for the affected version. |

To revise a decision, record the problem, alternatives, affected interfaces, migration, rollback and evidence. Open questions include licensing, public identity, moderation, and adoption of proposed M3 metadata. No production infrastructure choice is implied.
