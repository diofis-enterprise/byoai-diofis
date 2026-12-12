# Active delivery queue

Detailed work for phases 2 and 3 of [ROADMAP.md](ROADMAP.md). Keep this list compatible with the MCP task pointer. Each entry specifies dependency, writable scope and acceptance. Follow [AGENTS.md](AGENTS.md) for evidence and reporting.

- [ ] P2-01 Reserve improve_module during shortcut discovery.
  - Depends on the PR #1 candidate. Scope src/server.ts and test.sh or an isolated test helper invoked by test.sh.
  - Reproduce [M2](MODULE_SPEC.md) using the collision fixture in [TEST_STRATEGY.md](TEST_STRATEGY.md). Add a regression that fails before the fix. Reject the name with and without module-author. Verify a nonreserved shortcut still works. Preserve the current API, storage and dependency set.
  - Done when both negative checks fail for the expected reason, positive control passes and both baseline configurations pass.
- [ ] P2-02 Add an offline package validator.
  - Depends on P2-01. Scope scripts/validate-modules.mjs, tests/modules/ and test.sh. Reuse existing dependencies. Validate M1 and M2 on a supplied directory without booting the service or executing module text.
  - Include the three real modules, wrong slug, blank description, malformed manifest, duplicate name, reserved name and missing local reference. Exit nonzero with path and reason for invalid inputs. Do not edit real modules to make fixtures pass.

[CHECKPOINT GATE G2] Review validator results and approve or revise M3 before requiring new metadata.

- [ ] P2-03 Add version and visibility checks.
  - Depends on G2. Scope validator, studio/build.mjs, MODULE_SPEC.md and synthetic fixtures. Reject malformed metadata, exclude private guides from public output and retain current legacy compatibility. Build a temporary test catalog with a private sentinel and verify the sentinel is absent. Run baseline.
- [ ] P2-04 Automate regression checks.
  - Depends on P2-03. Scope CI workflow and test documentation. Use read-only permissions, Node 24, npm ci and bash test.sh. No deployment or secrets. Record a passing run and evidence that an invalid fixture is rejected. If CI authorization is unavailable, leave CI verification pending.
- [ ] P3-01 Prepare reproducible App Builder interviews.
  - Depends on P2-04. Scope evaluation/ and TEST_STRATEGY.md. Supply the five roadmap scenarios with fixed answer banks, open decisions, expected behavior and scoring sheets. No real client data. Check every scenario maps to an observable result.

[CHECKPOINT GATE G3] Practitioner reviews the answer bank and acceptable outcomes before live comparisons.

- [ ] P3-02 Compare starter and revised guides.
  - Depends on G3. Scope evaluation/results/ and ROADMAP.md. Run the paired tests in TEST_STRATEGY.md using authorized clients. Record incomplete runs as pending. Report differences, regressions and review outcome without private transcripts.

[CHECKPOINT GATE G4] Review results before expanding the catalog or planning the next delivery queue.
