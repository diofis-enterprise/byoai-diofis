# Synthetic baseline — 2026-12-13

Local execution in isolated Python environment: Python 3.13.5, NumPy 2.3.5, scikit-learn 1.8.0. Commands: python -m unittest discover -s research -v (3 passed); python research/pipeline.py (exit 0). Dataset SHA-256: 413c06e1e2353b79506c9a8e49bf5bc288aeacdf86b3e19f25a61bc4b9c500a5.

| Metric | Dummy (most frequent) | Decision Tree (depth 2, seed 42) |
|---|---:|---:|
| Group-held-out accuracy | 0.50 | 0.75 |
| Balanced accuracy | 0.50 | 0.75 |

16 authored variants, 8 cases, 6 scenario families, 4 group folds. 8 process-pass/8 process-fail labels; output 2 pass, 2 fail, 12 not_applicable. Output counts are not predictive metrics. These results establish only that a small deterministic pipeline runs on its fixtures. No real conversations, actual model-generated runs, expert calibration, independent generalization evidence or causal findings. The small dataset and authored labels make scores unsuitable for quality claims. A fresh dependency installation and integrator rerun are pending.
