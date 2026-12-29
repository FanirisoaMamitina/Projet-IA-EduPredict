"""Entraîne, évalue et sauvegarde le pipeline. Usage : python ml/train.py"""
import json
from pathlib import Path

import joblib
import pandas as pd
from sklearn.dummy import DummyClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
from sklearn.model_selection import (RepeatedStratifiedKFold, cross_val_score,
                                     train_test_split)
from sklearn.pipeline import Pipeline

from preprocessing import FEATURES, LABELS, build_preprocessor, risk_class

ROOT = Path(__file__).parent


def make(features, model=None):
    model = model or RandomForestClassifier(
        n_estimators=300, min_samples_leaf=3, class_weight="balanced", random_state=42)
    return Pipeline([("prep", build_preprocessor(features)), ("model", model)])


df = pd.read_csv(ROOT / "data" / "student-mat.csv", sep=";")
y = risk_class(df["G3"])
train, test, y_train, y_test = train_test_split(
    df, y, test_size=0.2, stratify=y, random_state=42)

# Comparaison par validation croisée, sur le jeu d'entraînement uniquement
cv = RepeatedStratifiedKFold(n_splits=5, n_repeats=5, random_state=42)
no_grades = [f for f in FEATURES if f != "G1"]
scenarios = {
    "reference_classe_majoritaire": (FEATURES, DummyClassifier()),
    "sans_notes": (no_grades, None),
    "avec_G1": (FEATURES, None),
    "avec_G1_sans_absences": ([f for f in FEATURES if f != "absences"], None),
}
comparison = {
    name: round(cross_val_score(make(f, m), train[f], y_train, cv=cv,
                                scoring="f1_macro").mean(), 3)
    for name, (f, m) in scenarios.items()
}

pipe = make(FEATURES).fit(train[FEATURES], y_train)
pred = pipe.predict(test[FEATURES])
report = classification_report(y_test, pred, target_names=LABELS, output_dict=True)
metrics = {
    "accuracy": accuracy_score(y_test, pred),
    "precision_macro": report["macro avg"]["precision"],
    "recall_macro": report["macro avg"]["recall"],
    "f1_macro": report["macro avg"]["f1-score"],
    "per_class": {k: report[k] for k in LABELS},
    "confusion_matrix": confusion_matrix(y_test, pred, labels=[0, 1, 2]).tolist(),
    "labels": LABELS,
    "n_train": len(train),
    "n_test": len(test),
    "class_counts": {LABELS[i]: int((y == i).sum()) for i in range(3)},
    "cv_f1_macro": comparison,
    "features": FEATURES,
}
joblib.dump(pipe, ROOT / "model.pkl")
(ROOT / "metrics.json").write_text(json.dumps(metrics, indent=2))
print(json.dumps(metrics, indent=2))
