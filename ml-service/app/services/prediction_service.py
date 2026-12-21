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


class StudyCompletionPredictor:
    def __init__(self):
        self.model = None

    def train(self, training_data: pd.DataFrame):
        """Train the model using historical study-session records."""

        required_columns = FEATURE_COLUMNS + ["completed"]

        missing = set(required_columns) - set(training_data.columns)

        if missing:
            raise ValueError(
                f"Missing required columns: {sorted(missing)}"
            )

        if training_data.empty:
            raise ValueError("Training data cannot be empty.")

        if training_data["completed"].nunique() < 2:
            raise ValueError(
                "Training data must contain both completed and "
                "not-completed examples."
            )

        if training_data[FEATURE_COLUMNS].isnull().any().any():
            raise ValueError("Training features cannot contain missing values.")

        numeric_transformer = StandardScaler()

        categorical_transformer = OneHotEncoder(
            handle_unknown="ignore"
        )

        preprocessor = ColumnTransformer(
            transformers=[
                ("numeric", numeric_transformer, NUMERIC_FEATURES),
                ("categorical", categorical_transformer, CATEGORICAL_FEATURES),
            ]
        )

        self.model = Pipeline(
            steps=[
                ("preprocessor", preprocessor),
                (
                    "classifier",
                    RandomForestClassifier(
                        n_estimators=100,
                        max_depth=8,
                        random_state=42,
                        class_weight="balanced",
                    ),
                ),
            ]
        )

        self.model.fit(
            training_data[FEATURE_COLUMNS],
            training_data["completed"].astype(int),
        )

        return self

    def predict(self, student_data: dict):
        """Estimate the probability of completing a study session."""

        if self.model is None:
            raise RuntimeError("Model has not been trained yet.")

        input_data = pd.DataFrame(
            [student_data],
            columns=FEATURE_COLUMNS,
        )

        if input_data.isnull().any().any():
            raise ValueError("Prediction input cannot contain missing values.")

        probabilities = self.model.predict_proba(input_data)[0]

        classes = list(self.model.named_steps["classifier"].classes_)

        completed_index = classes.index(1)

        completion_probability = float(
            probabilities[completed_index]
        )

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