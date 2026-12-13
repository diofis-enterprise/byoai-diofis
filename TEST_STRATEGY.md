# Test strategy — transport, method and outcome are different evidence

Current baseline Node 24, npm ci, bash test.sh on trusted Linux checkout with port 3901 free. Test suite uses disposable data and covers build, MCP, CORS, isolation, gates and Learning Lab API/export. Run git diff --check. For docs-only changes check links, stale claims and bilingual parity; do not invent a runtime result. Browser checks are separate. PR #1's older two-configuration and Studio tests are candidate tests, not current main.

## Behavioral evaluation (planned)
Use [D01–D08](skills/guided-app-builder/references/discovery-cases.md) plus synthetic domain cases. Compare previous and candidate methods in fresh chats with fixed answer bank, model/config and reviewer within pairs. Repeat across models/clients. Record exact framework execution version if known, client/model/settings, transcript completeness, outcomes and limitations; capture-time fingerprint alone is not historical proof. Keep raw transcripts private; record sanitized scores and findings in repo.

| Dimension | Candidate measures |
|---|---|
| Framework | Consistency, coverage of rules/exceptions, scope, clear stop criteria, conflicts |
| Process | Important decisions elicited, unsupported assumptions, irrelevant/repeated questions, adaptation, user burden, handling of ambiguity/failure |
| Output | Correctness vs reference, decision traceability, completeness, testability and practical usefulness |

For each critical decision record confirmed, explicit open, overlooked or invented. Distinguish missing evidence from a failed result. Use deterministic checks where possible, calibrated AI judge(s), user feedback and human expert review where needed. Score process and output independently; compare to baseline, report regressions, not just aggregate scores. Calibrate judges on labeled examples and inspect disagreement; no single judge certifies quality. No claim of ML training or automatic updating. Full evaluation engine, thresholds and calibrated rubric remain future work. A proposed rubric and synthetic-only executable baseline are in [research/README.md](research/README.md); run its three unit tests and pipeline separately. A passing synthetic experiment does not validate the real AI behavior.

## Research privacy
Use synthetic or consented redacted material. Drafts excluded from exports. Data subject withdrawal and retention apply to derived/exported copies; future training or third-party analysis requires separately approved permissions. No private transcripts, tokens or datasets in Git.

## Independent handoff
A receiving agent given only repository context should identify PAUSED status, current production SHA, PR #1 candidate, next deferred task and acceptance constraints. No coding during a handoff check unless authorized. Historical collision fixtures and candidate test procedures remain in [PR #1 test strategy](https://github.com/diofis-enterprise/byoai-diofis/blob/953abcea92d2ac8d484a0aa20e1cc5902aeed156/TEST_STRATEGY.md); adapt them when reconciling, not blindly execute against main.
