
from pathlib import Path

import joblib
import numpy as np
import pandas as pd
import tensorflow as tf

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field


# Project paths
BASE_DIR = Path(__file__).resolve().parent.parent
ARTIFACTS_DIR = BASE_DIR / "ml-artifacts"

MODEL_PATH = ARTIFACTS_DIR / "protinsight_model.keras"
PREPROCESSOR_PATH = ARTIFACTS_DIR / "preprocessors.joblib"


# Load trained model and preprocessing objects
model = tf.keras.models.load_model(MODEL_PATH)
preprocessors = joblib.load(PREPROCESSOR_PATH)

genomics_preprocessor = preprocessors["genomics_preprocessor"]
transcriptomics_preprocessor = preprocessors["transcriptomics_preprocessor"]
conditions_preprocessor = preprocessors["conditions_preprocessor"]


app = FastAPI(
    title="ProtInsight API",
    description="Explainable protein production prediction prototype",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class PredictionInput(BaseModel):
    gene_length: int = Field(gt=0)
    gc_content: float = Field(ge=0, le=1)
    mrna_abundance: float = Field(ge=0)
    temperature_C: float
    heatshock_minutes: float = Field(ge=0)
    construct: str


@app.get("/")
def home():
    return {"message": "ProtInsight API is running"}


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "model_loaded": model is not None,
    }


@app.post("/predict")
def predict(data: PredictionInput):
    try:
        # Prepare genomics branch
        genomics_df = pd.DataFrame([{
            "gene_length": data.gene_length,
            "gc_content": data.gc_content,
        }])

        X_genomics = genomics_preprocessor.transform(genomics_df)

        # Prepare transcriptomics branch
        transcriptomics_df = pd.DataFrame([{
            "mrna_abundance": data.mrna_abundance,
        }])

        transcriptomics_df["mrna_abundance"] = np.log1p(
            transcriptomics_df["mrna_abundance"]
        )

        X_transcriptomics = transcriptomics_preprocessor.transform(
            transcriptomics_df
        )

        # Prepare experimental conditions branch
        conditions_df = pd.DataFrame([{
            "temperature_C": data.temperature_C,
            "heatshock_minutes": data.heatshock_minutes,
            "construct": data.construct,
        }])

        X_conditions = conditions_preprocessor.transform(conditions_df)

        # Predict log-transformed footprint abundance
        prediction_log = float(
            model.predict(
                [X_genomics, X_transcriptomics, X_conditions],
                verbose=0,
            )[0][0]
        )

        # Convert prediction back to original scale
        prediction = max(0.0, float(np.expm1(prediction_log)))

        return {
            "predicted_footprint_abundance": round(prediction, 4),
            "predicted_log_abundance": round(prediction_log, 4),
            "target": "ribosome-footprint abundance",
            "note": (
                "This prototype predicts ribosome-footprint abundance, "
                "not directly measured protein abundance."
            ),
        }

    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail=f"Prediction failed: {str(exc)}",
        ) from exc
