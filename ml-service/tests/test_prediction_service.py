import pandas as pd
import pytest

from app.services.prediction_service import StudyCompletionPredictor


@pytest.fixture
def training_data():
    return pd.DataFrame({
        "subject": [
            "Math", "Math", "Science", "Science",
            "English", "English", "Python", "Python",
            "Math", "Science", "English", "Python",
        ],
        "planned_duration": [
            30, 60, 45, 90, 30, 60, 45, 90, 30, 60, 45, 90
        ],
        "completed_sessions": [
            10, 2, 8, 1, 9, 2, 8, 1, 7, 3, 6, 2
        ],
        "total_sessions": [
            12, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10
        ],
        "completion_rate": [
            0.83, 0.20, 0.80, 0.10, 0.90, 0.20,
            0.80, 0.10, 0.70, 0.30, 0.60, 0.20
        ],
        "average_study_duration": [
            35, 15, 50, 20, 35, 15, 50, 20, 40, 25, 35, 20
        ],
        "overdue_sessions": [
            0, 5, 1, 6, 0, 5, 1, 6, 1, 4, 2, 5
        ],
        "completed": [
            1, 0, 1, 0, 1, 0,
            1, 0, 1, 0, 1, 0
        ],
    })


def test_model_training(training_data):
    predictor = StudyCompletionPredictor()
    predictor.train(training_data)

    assert predictor.model is not None


def test_prediction_output(training_data):
    predictor = StudyCompletionPredictor()
    predictor.train(training_data)

    result = predictor.predict({
        "subject": "Math",
        "planned_duration": 45,
        "completed_sessions": 8,
        "total_sessions": 10,
        "completion_rate": 0.8,
        "average_study_duration": 40,
        "overdue_sessions": 1,
    })

    assert 0 <= result["completion_probability"] <= 100

    assert result["prediction"] in [
        "Likely to complete",
        "May need support",
    ]


def test_prediction_requires_training():
    predictor = StudyCompletionPredictor()

    with pytest.raises(RuntimeError):
        predictor.predict({})


def test_training_requires_both_classes():
    predictor = StudyCompletionPredictor()

    data = pd.DataFrame({
        "subject": ["Math", "Science"],
        "planned_duration": [30, 60],
        "completed_sessions": [5, 8],
        "total_sessions": [10, 10],
        "completion_rate": [0.5, 0.8],
        "average_study_duration": [25, 50],
        "overdue_sessions": [2, 0],
        "completed": [1, 1],
    })

    with pytest.raises(ValueError):
        predictor.train(data)