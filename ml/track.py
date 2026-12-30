"""Entraîne le modèle puis enregistre l'essai dans MLflow. Usage : python ml/track.py"""
import json
import runpy
import sys
from pathlib import Path

import mlflow

ML = Path(__file__).parent
sys.path.insert(0, str(ML))
runpy.run_path(str(ML / "train.py"), run_name="__main__")
metrics = json.loads((ML / "metrics.json").read_text())

mlflow.set_tracking_uri("sqlite:///mlflow.db")
mlflow.set_experiment("edupredict")
with mlflow.start_run():
    mlflow.log_params({"modele": "RandomForest", "n_estimators": 300, "min_samples_leaf": 3,
                       "variables": len(metrics["features"])})
    mlflow.log_metrics({k: metrics[k] for k in
                        ("accuracy", "precision_macro", "recall_macro", "f1_macro")})
    mlflow.log_artifact(str(ML / "model.pkl"))
    mlflow.log_artifact(str(ML / "metrics.json"))
print("Essai enregistré dans MLflow.")
