"""Compare les données reçues par l'API aux données d'entraînement.
Usage : python ml/drift.py          (prédictions réelles enregistrées)
        python ml/drift.py --demo   (dérive SIMULÉE, pour la démonstration)
"""
import json
import sqlite3
import sys
from pathlib import Path

import pandas as pd
from evidently import Report
from evidently.presets import DataDriftPreset

from preprocessing import FEATURES

ROOT = Path(__file__).parent.parent
reference = pd.read_csv(ROOT / "ml" / "data" / "student-mat.csv", sep=";")[FEATURES]

if "--demo" in sys.argv:
    current = reference.sample(100, replace=True, random_state=1)
    current["G1"] = (current["G1"] - 4).clip(lower=0)
    current["absences"] = current["absences"] + 8
    output = ROOT / "drift_report_demo.html"
    print("ATTENTION : données simulées (G1 baissé de 4, absences augmentées de 8).")
else:
    database = ROOT / "backend" / "edupredict.db"
    if not database.exists():
        sys.exit("Aucune base : lancez l'API et faites des prédictions.")
    con = sqlite3.connect(database)
    rows = [json.loads(r[0]) for r in con.execute("SELECT features FROM predictions")]
    con.close()
    if len(rows) < 30:
        sys.exit(f"{len(rows)} prédictions : il en faut au moins 30. Essayez --demo.")
    current = pd.DataFrame(rows)[FEATURES]
    output = ROOT / "drift_report.html"

Report([DataDriftPreset()]).run(current_data=current, reference_data=reference).save_html(str(output))
print(f"Rapport créé : {output.name}")
