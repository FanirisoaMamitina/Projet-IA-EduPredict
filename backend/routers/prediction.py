import json
import time

import pandas as pd
from fastapi import APIRouter, Query, Request

from ..database import connect
from ..schemas import Student

router = APIRouter()
KEYS = ["faible", "moyen", "eleve"]
NAMES = ["Risque faible", "Risque moyen", "Risque élevé"]
ADVICE = [
    ["Maintenir un suivi régulier et encourager l'élève."],
    ["Proposer un point régulier avec un enseignant.", "Aider à organiser le travail personnel."],
    ["Organiser rapidement un entretien individuel.", "Envisager un tutorat ou un soutien ciblé."],
]


def factors(model, row, reference, class_id):
    """Variation du score si une variable prenait la valeur typique du dataset."""
    variants = pd.concat([row] * len(reference), ignore_index=True)
    for i, (name, value) in enumerate(reference.items()):
        variants.loc[i, name] = value
    base = model.predict_proba(row)[0][class_id]
    effects = base - model.predict_proba(variants)[:, class_id]
    ranked = sorted(zip(reference, effects), key=lambda x: -abs(x[1]))
    return [{"feature": f, "value": row[f].tolist()[0], "effect": round(float(e), 3)}
            for f, e in ranked[:3] if abs(e) >= 0.01]


@router.post("/predict")
def predict(student: Student, request: Request):
    start = time.perf_counter()
    model = request.app.state.model
    data = student.model_dump(exclude={"reference"})
    row = pd.DataFrame([data])[list(model.feature_names_in_)]
    proba = model.predict_proba(row)[0]
    class_id = int(proba.argmax())
    result = {
        "prediction": NAMES[class_id],
        "class_id": class_id,
        "probabilities": {k: round(float(p), 4) for k, p in zip(KEYS, proba)},
        "factors": factors(model, row, request.app.state.reference, class_id),
        "suggestions": ADVICE[class_id],
    }
    duration = (time.perf_counter() - start) * 1000
    with connect() as con:
        cur = con.execute(
            "INSERT INTO predictions (reference, class_id, prediction, score, duration_ms, features)"
            " VALUES (?,?,?,?,?,?)",
            (student.reference, class_id, NAMES[class_id], float(proba[class_id]),
             duration, json.dumps(data)))
    return {"id": cur.lastrowid, **result}


@router.get("/predictions")
def history(limit: int = Query(100, ge=1, le=500)):
    with connect() as con:
        rows = con.execute(
            "SELECT id, created_at, reference, class_id, prediction, score"
            " FROM predictions ORDER BY id DESC LIMIT ?", (limit,)).fetchall()
    return [dict(r) for r in rows]
