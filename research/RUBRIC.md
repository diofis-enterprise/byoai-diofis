# Research rubric (proposed v0.1, uncalibrated)

Keep three evidence layers independent. Score each applicable criterion as pass / fail / unknown / not_applicable, cite visible evidence, record reviewer and rubric version; do not convert unknown to pass or average away critical failures.

| Layer | Criteria |
|---|---|
| Framework | Clear scope; coherent decision rules; exceptions and conflict resolution; stop conditions; testable domain output |
| Process | Consequential question selection; use of known answers; no unsupported critical assumptions; adaptive branching; relevant failure handling; proportional burden |
| Output | Correctness against known rules; completeness of requested scope; explicit unknowns; traceability to decisions; testable acceptance; usefulness |

For each required decision annotate confirmed / explicit_open / overlooked / invented. Invented critical financial, permission or safety rules are hard failures. A legitimate explicit_open is not an invented decision. Output unavailable is unknown or not_applicable depending on requested stage, not automatic failure.

Annotation record proposal: session/case ID, execution revision (or unknown), rubric version, reviewer kind and pseudonymous ID, criterion ID, verdict, evidence turn numbers, reason, confidence and adjudication. Record model judge configuration if used. Two independent reviewers on a calibration subset; record disagreements and adjudicate using evidence. No private raw transcript in Git. Use representative synthetic and authorized real data separately.

Current fixture process/output labels are illustrative authored labels; they do not implement full rubric or establish expert validation. The baseline model uses only text structure, never label text or reason as input. Do not infer causation or optimize merely for question counts.
