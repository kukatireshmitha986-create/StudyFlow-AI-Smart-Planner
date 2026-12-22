from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

from app.services.prediction_service import StudyCompletionPredictor


app = FastAPI(
    title="StudyFlow AI - ML Service",
    description="Intelligent study planning and learning analytics API.",
    version="1.0.0",
)


predictor = StudyCompletionPredictor()


class StudyPredictionInput(BaseModel):
    subject: str = Field(min_length=1, max_length=100)
    planned_duration: int = Field(gt=0, le=600)
    completed_sessions: int = Field(ge=0)
    total_sessions: int = Field(gt=0)
    completion_rate: float = Field(ge=0, le=1)
    average_study_duration: float = Field(ge=0, le=600)
    overdue_sessions: int = Field(ge=0)


@app.get("/")
def home():
    return {
        "success": True,
        "message": "Welcome to StudyFlow AI ML Service",
        "version": "1.0.0",
    }


@app.get("/health")
def health_check():
    return {
        "success": True,
        "status": "healthy",
        "service": "StudyFlow AI ML Service",
        "version": "1.0.0",
    }


@app.post("/api/v1/predict/completion")
def predict_completion(data: StudyPredictionInput):
    if data.completed_sessions > data.total_sessions:
        raise HTTPException(
            status_code=422,
            detail="Completed sessions cannot exceed total sessions.",
        )

    try:
        result = predictor.predict(data.model_dump())

        return {
            "success": True,
            "data": result,
        }

    except RuntimeError:
        raise HTTPException(
            status_code=503,
            detail="Prediction model is not trained yet.",
        )