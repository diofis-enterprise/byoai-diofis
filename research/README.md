# BYOAI offline research foundation

Synthetic-only executable pilot, authorized 2026-12-13. Not part of MCP runtime. No production access, external model calls, private data, model deployment or automatic framework changes.

## Run locally

Python 3.13 (tested 3.13.5); create a separate virtual environment, install requirements, then run from repository root:

```sh
python -m venv .venv-research
. .venv-research/bin/activate
python -m pip install -r research/requirements.txt
python -m unittest discover -s research -v
python research/pipeline.py > /tmp/byoai-research-report.json
```

The CLI uses only the checked-in authored synthetic benchmark. It deliberately accepts no arbitrary dataset paths. Do not replace fixtures with private material. JSON stdout contains versions, dataset SHA-256, feature names, split membership, predictions and metrics. Save reports privately by default; only reviewed synthetic reports may be committed. No trained model is persisted.

## Components and maturity

- benchmarks.json: eight D01–D08 scenarios based on the existing adaptive discovery cases, short authored pass/fail examples, fixed illustrative answer banks. Not full interviews, real AI executions, human labels or expert ground truth.
- pipeline.py: input checks, deterministic text-structure features, group-aware cross-validation, dummy classifier and shallow Decision Tree. Process-pass target only. Output labels counted separately; no output predictor.
- test_pipeline.py: fixture coverage, feature extraction, reproducibility, group isolation and report structure.
- RUBRIC.md: proposed separate evaluation dimensions and annotation protocol.
- DATA_CONTRACT.md: provenance requirements and future private dataset boundary.
- BASELINE.md: tested synthetic experiment evidence and limitations.
- requirements.txt: direct dependency versions tested, not a complete transitive lock.

## Road ahead

1. Review case answer banks and rubric; obtain independent annotation and judge calibration.
2. Run actual fresh paired conversations using user-owned models. Record version/model/settings and outputs; do not conflate synthetic authored examples with actual simulated AI executions. Measure process and output separately, including missing evidence.
3. Collect voluntary Learning Lab contributions for quality evaluation; audit capture versus execution provenance, retention and withdrawal. A private import adapter and training authorization are separate future tasks. Existing Phase 1 consent does not authorize training.
4. Only after adequate representative labeled data and approvals, compare feature sets, regression/classification, clustering and uncertainty on held-out groups. Track dataset versions and experiments; consider MLflow, Pandas, notebooks and richer tooling when needed. No inference dependency in core service.
5. Propose changes based on findings, run controlled paired tests, review and PR. Never automatically change a public framework from predictions.

The synthetic pilot is not a claim of improvement. Surface features are weak proxies and authored labels are biased. The benchmark intentionally contains both good and bad examples with similar shapes; semantic quality requires independent review. The research package is domain-neutral at the pipeline level; D01–D08 is only the first App Builder case bank.
