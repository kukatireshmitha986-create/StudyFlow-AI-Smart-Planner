
from pathlib import Path

import joblib
import pandas as pd

from sklearn.compose import ColumnTransformer
from sklearn.ensemble import RandomForestClassifier
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler


FEATURE_COLUMNS = [
    "subject",
    "planned_duration",
    "completed_sessions",
    "total_sessions",
    "completion_rate",
    "average_study_duration",
    "overdue_sessions",
]

CATEGORICAL_FEATURES = ["subject"]

NUMERIC_FEATURES = [
    "planned_duration",
    "completed_sessions",
    "total_sessions",
    "completion_rate",
    "average_study_duration",
    "overdue_sessions",
]

MODEL_PATH = Path(__file__).resolve().parents[2] / "model.joblib"


class StudyCompletionPredictor:
    def __init__(self):
        self.model = None

    def train(self, training_data: pd.DataFrame):
        required_columns = FEATURE_COLUMNS + ["completed"]
        missing = set(required_columns) - set(training_data.columns)

        if missing:
            raise ValueError(f"Missing columns: {sorted(missing)}")

        if training_data.empty:
            raise ValueError("Training data cannot be empty.")

        if training_data["completed"].nunique() < 2:
            raise ValueError("Both completion classes are required.")

        if training_data[required_columns].isnull().any().any():
            raise ValueError("Training data cannot contain missing values.")

        preprocessor = ColumnTransformer(
            transformers=[
                ("numeric", StandardScaler(), NUMERIC_FEATURES),
                (
                    "categorical",
                    OneHotEncoder(handle_unknown="ignore"),
                    CATEGORICAL_FEATURES,
                ),
            ]
        )

        self.model = Pipeline(
            steps=[
                ("preprocessor", preprocessor),
                (
                    "classifier",
                    RandomForestClassifier(
                        n_estimators=200,
                        max_depth=8,
                        min_samples_leaf=2,
                        class_weight="balanced",
                        random_state=42,
                    ),
                ),
            ]
        )

        self.model.fit(
            training_data[FEATURE_COLUMNS],
            training_data["completed"].astype(int),
        )

        return self

    def save(self):
        if self.model is None:
            raise RuntimeError("Train the model before saving.")

        joblib.dump(self.model, MODEL_PATH)

    def load(self):
        if not MODEL_PATH.exists():
            raise FileNotFoundError(
                f"Trained model not found: {MODEL_PATH}"
            )

        self.model = joblib.load(MODEL_PATH)
        return self

    def predict(self, student_data: dict):
        if self.model is None:
            raise RuntimeError("Model has not been trained yet.")

        input_data = pd.DataFrame(
            [student_data],
            columns=FEATURE_COLUMNS,
        )

        if input_data.isnull().any().any():
            raise ValueError("Prediction input cannot contain missing values.")

        probability = self.model.predict_proba(input_data)[0]
        classes = list(self.model.named_steps["classifier"].classes_)

        completion_probability = float(probability[classes.index(1)])

        return {
            "completion_probability": round(
                completion_probability * 100, 2
            ),
            "prediction": (
                "Likely to complete"
                if completion_probability >= 0.5
                else "May need support"
            ),
        }
