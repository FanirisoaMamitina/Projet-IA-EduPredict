from fastapi import APIRouter

from ..database import connect

router = APIRouter()


@router.get("/stats")
def stats():
    with connect() as con:
        counts = dict(con.execute(
            "SELECT class_id, COUNT(*) FROM predictions GROUP BY class_id").fetchall())
        avg = con.execute("SELECT AVG(duration_ms) FROM predictions").fetchone()[0]
    return {
        "total": sum(counts.values()),
        "faible": counts.get(0, 0),
        "moyen": counts.get(1, 0),
        "eleve": counts.get(2, 0),
        "avg_prediction_ms": round(avg, 1) if avg is not None else None,
    }
