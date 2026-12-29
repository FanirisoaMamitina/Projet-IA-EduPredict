import json
import os
from contextlib import asynccontextmanager
from pathlib import Path

import joblib
import pandas as pd
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import init_db
from .routers import model, prediction, statistics

ML_DIR = Path(os.getenv("ML_DIR", str(Path(__file__).parent.parent / "ml")))


@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.model = joblib.load(ML_DIR / "model.pkl")
    app.state.metrics = json.loads((ML_DIR / "metrics.json").read_text())
    df = pd.read_csv(ML_DIR / "data" / "student-mat.csv", sep=";")
    df = df[list(app.state.model.feature_names_in_)]
    app.state.reference = {
        c: (int(df[c].median()) if pd.api.types.is_numeric_dtype(df[c]) else df[c].mode()[0])
        for c in df.columns}
    init_db()
    yield


app = FastAPI(title="EduPredict API", lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("CORS_ORIGINS", "http://localhost:3000").split(","),
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)
for r in (model, prediction, statistics):
    app.include_router(r.router)
