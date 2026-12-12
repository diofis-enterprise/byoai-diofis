# BYOAI project memory

- Active task: P2-01
- Next checkpoint: G2 after P2-02
- Baseline before this handoff: 045258cc51b9d65a5708bbbac95c9e2b0cdbbb26 on feat/multidomain-modules, [PR #1](https://github.com/diofis-enterprise/byoai-diofis/pull/1). Fetch current refs and record the actual checkout SHA. Do not reset to the older baseline.
- Scope: prove that an independent coding agent can execute one focused task from repository context. [Queue](TASKS.md) and [test plan](TEST_STRATEGY.md).
- Existing evidence: TypeScript build and MCP tests previously passed with three guides and with App Builder removed. Studio browser checks passed at 360 and 1280 pixels. No independent DeepSeek result, practitioner validation, Pages activation or hosted MCP acceptance is claimed.
- Constraint: no deployment, model credentials or production access required for P2-01. Keep the application code unchanged during the handoff rehearsal.
- Pending decisions: G2 metadata design, G3 practitioner expectations, G4 rollout. See [decisions](DECISIONS.md).

## Log convention

Append task ID, input revision, commands, outcomes, remaining risks, next pointer and link to evidence. Update the active task above in the same change. Keep this engineering log separate from end-user project memory in SQLite.
