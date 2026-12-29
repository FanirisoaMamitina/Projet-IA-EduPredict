"""Variables, cible et prétraitement partagés."""
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder

NUMERIC = ["age", "studytime", "failures", "absences", "Medu", "Fedu", "health", "G1"]
CATEGORICAL = ["famsup", "schoolsup", "internet", "activities"]
FEATURES = NUMERIC + CATEGORICAL
LABELS = ["faible", "moyen", "eleve"]  # class_id 0, 1, 2


def risk_class(g3: pd.Series) -> pd.Series:
    """G3 >= 14 : faible (0) ; 10 à 13 : moyen (1) ; < 10 : élevé (2)."""
    return g3.apply(lambda g: 2 if g < 10 else (1 if g < 14 else 0))


def build_preprocessor(features):
    cat = [c for c in features if c in CATEGORICAL]
    return ColumnTransformer(
        [("cat", OneHotEncoder(drop="if_binary", handle_unknown="ignore"), cat)],
        remainder="passthrough",
    )
