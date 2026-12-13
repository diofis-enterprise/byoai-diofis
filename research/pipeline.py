"""Offline synthetic-only baseline. No network, production access or model export."""
import argparse
import hashlib
import json
import platform
from pathlib import Path

import numpy as np
import sklearn
from sklearn.dummy import DummyClassifier
from sklearn.metrics import balanced_accuracy_score, accuracy_score
from sklearn.model_selection import GroupKFold
from sklearn.tree import DecisionTreeClassifier

ROOT = Path(__file__).resolve().parent
FEATURES = ("user_turns", "assistant_turns", "assistant_chars", "question_marks", "first_reply_chars", "first_reply_questions")
SEED = 42


def load_cases():
    raw = (ROOT / "benchmarks.json").read_bytes()
    data = json.loads(raw)
    if data.get("schema_version") != 1 or data.get("source") != "synthetic_fixture" or data.get("label_status") != "illustrative_unvalidated":
        raise ValueError("Only authored synthetic benchmark fixtures are permitted")
    rows = []
    ids = set()
    for case in data["cases"]:
        if case["id"] in ids or not case["group"] or not case["expected"] or not case["answer_bank"]:
            raise ValueError("Invalid or duplicate benchmark case")
        ids.add(case["id"])
        for variant in case["variants"]:
            if set(variant) != {"id", "turns", "process", "output", "reason"}:
                raise ValueError("Invalid variant fields")
            key = case["id"] + "-" + variant["id"]
            if key in ids:
                raise ValueError("Duplicate variant")
            ids.add(key)
            turns = variant["turns"]
            if not turns or turns[0][0] != "user" or turns[-1][0] != "assistant" or any(not isinstance(t, list) or len(t) != 2 or t[0] not in ("user", "assistant") or not isinstance(t[1], str) or not t[1].strip() for t in turns):
                raise ValueError("Invalid visible transcript")
            if variant["process"] not in ("pass", "fail") or variant["output"] not in ("pass", "fail", "not_applicable") or not variant["reason"]:
                raise ValueError("Invalid illustrative labels")
            rows.append({**variant, "id": key, "group": case["group"], "case": case["id"]})
    return rows, hashlib.sha256(raw).hexdigest()


def features(turns):
    replies = [text for role, text in turns if role == "assistant"]
    return [sum(role == "user" for role, _ in turns), len(replies), sum(map(len, replies)), sum(t.count("?") for t in replies), len(replies[0]), replies[0].count("?")]


def evaluate(rows, digest):
    # Labels, scenario IDs, groups, variant IDs and reason are NOT features.
    x = np.array([features(r["turns"]) for r in rows])
    y = np.array([int(r["process"] == "pass") for r in rows])
    groups = np.array([r["group"] for r in rows])
    splits = list(GroupKFold(n_splits=min(4, len(set(groups)))).split(x, y, groups))
    models = {"dummy": DummyClassifier(strategy="most_frequent"), "tree": DecisionTreeClassifier(max_depth=2, random_state=SEED)}
    results = {}
    folds = []
    for train, test in splits:
        assert not set(groups[train]) & set(groups[test])
        if len(set(y[train])) != 2 or len(set(y[test])) != 2:
            raise ValueError("Both labels required in each fold")
        folds.append({"train_groups": sorted(set(groups[train])), "test_groups": sorted(set(groups[test]))})
    for name, model in models.items():
        pred = np.full(len(y), -1)
        for train, test in splits:
            model.fit(x[train], y[train])
            pred[test] = model.predict(x[test])
        assert (pred >= 0).all()
        results[name] = {"accuracy": float(accuracy_score(y, pred)), "balanced_accuracy": float(balanced_accuracy_score(y, pred)), "predictions": [{"id": r["id"], "expected": int(y[i]), "predicted": int(pred[i])} for i, r in enumerate(rows)]}
    return {"schema_version": 1, "source": "synthetic_fixture", "label_status": "illustrative_unvalidated", "dataset_sha256": digest, "python": platform.python_version(), "sklearn": sklearn.__version__, "numpy": np.__version__, "seed": SEED, "features": list(FEATURES), "rows": len(rows), "groups": len(set(groups)), "target": "process_pass", "folds": folds, "models": results, "output_labels": {label: sum(r["output"] == label for r in rows) for label in ("pass", "fail", "not_applicable")}, "limitations": "Authored synthetic transcripts and labels only; not real AI runs, not expert validated, not causal, not a production predictor. Framework and output require separate review."}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.parse_args()  # No arbitrary dataset, database, output or model paths.
    rows, digest = load_cases()
    print(json.dumps(evaluate(rows, digest), indent=2, sort_keys=True))


if __name__ == "__main__":
    main()
