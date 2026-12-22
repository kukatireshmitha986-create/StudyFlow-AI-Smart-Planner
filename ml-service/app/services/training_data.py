import numpy as np
import pandas as pd


def generate_training_data(rows: int = 1000) -> pd.DataFrame:
    """
    Generate illustrative synthetic data for initial model development.
    This is not real student data and is not suitable for production
    predictions without validation on genuine study records.
    """
    rng = np.random.default_rng(42)

    subjects = [
        "Python",
        "Machine Learning",
        "Data Structures",
        "DBMS",
        "Mathematics",
        "Computer Networks",
        "Statistics",
    ]

    data = pd.DataFrame(
        {
            "subject": rng.choice(subjects, rows),
            "planned_duration": rng.integers(15, 181, rows),
            "total_sessions": rng.integers(1, 31, rows),
            "overdue_sessions": rng.integers(0, 11, rows),
            "average_study_duration": rng.uniform(10, 180, rows),
        }
    )

    data["completed_sessions"] = [
        rng.integers(0, total + 1)
        for total in data["total_sessions"]
    ]

    data["completion_rate"] = (
        data["completed_sessions"] / data["total_sessions"]
    )

    # Create illustrative completion labels from study patterns.
    score = (
        2.5 * data["completion_rate"]
        + 0.012 * data["average_study_duration"]
        - 0.22 * data["overdue_sessions"]
        - 0.004 * data["planned_duration"]
        + rng.normal(0, 0.7, rows)
    )

    probability = 1 / (1 + np.exp(-score))
    data["completed"] = rng.binomial(1, probability)

    return data