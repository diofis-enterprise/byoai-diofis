# Module contract — current M1 and proposed M2/M3

M1 describes main at the pause checkpoint. M2/M3 are design proposals from PR #1, not current runtime contracts or approved enforcement. No validator/manifest/automatic badges are deployed. Resume only after owner authorization.

## M1 — current package

A module directory under skills/ has a SKILL.md with YAML frontmatter. The name equals the directory slug matching `^[a-z0-9]+(-[a-z0-9]+)*$`. Description is a nonblank string. The catalog publishes only these two fields. Guide text should identify users, inputs, question branches, stop conditions, output and checks. Simple guides may use prose rather than fixed headings.

Optional references/*.md are loaded one directory deep. Address them as skill://<slug>/references/<filename>. The main guide is skill://<slug>/SKILL.md. Only install reviewed packages. Restart the current service to refresh resources.

## M2 — prompt namespace

Proposed optional prompts.json is a JSON object mapping unique shortcut names to nonempty instruction strings. Names match `^[a-z][a-z0-9_]{0,63}$`. Shortcut arguments use project_id except the legacy start_discovery(initial_idea). Reject duplicate names across modules and reserve these names even if the corresponding optional guide is absent.

- list_skills
- start_module
- create_module
- improve_module
- run_next_task

The PR #1 candidate omits improve_module from its explicit reserved list; historical P2-01 would close this gap after reconciliation. Main does not load prompts.json. Reject during discovery with the offending name before the service accepts requests. Preserve the existing Guided App Builder shortcuts.

## M3 — proposed metadata and examples

For new public submissions propose a sibling module.json, separate from prompts.json. Example for validator fixtures only.

```json
{"schema_version":1,"version":"0.1.0","origin":"ai","visibility":"private","review":"draft"}
```

Unapproved initial proposal uses integer schema_version 1, numeric major.minor.patch version, origin ai, human or mixed, visibility private or public and review draft. No automatic expert badges. A missing manifest on a legacy package must remain readable and carry no inferred approval. Private entries are ineligible for public build. Decide legacy publication migration explicitly before enforcing metadata. Keep actual author names optional and consent-based.

Expected examples cover normal, exception and missing-input cases. Each contains synthetic inputs, expected outcome and reason. Revisions also include one regression example. A format check cannot certify the method. [Quality evidence](PRODUCT_DIRECTION.md) governs review.


## Evaluation boundaries
A module must express domain-appropriate inputs, decisions, exceptions, checks and outputs. Templates alone are not validation. Record provenance and scope for composition. Separate AI/human origin, review and version-specific quality evidence. General-purpose memory and private package publication controls are not yet live. See [PRODUCT_DIRECTION.md](PRODUCT_DIRECTION.md) and [TEST_STRATEGY.md](TEST_STRATEGY.md).
