import { useEffect, useMemo, useState } from "react";
import {
  Trophy,
  Target,
  Flame,
  CheckCircle2,
  Plus,
  Trash2,
  Sparkles,
  Flag,
  Award,
  X,
} from "lucide-react";
import "./Challenges.css";

const STORAGE_KEY = "studyflow_challenges";

const getLocalDate = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const defaultChallenges = [
  {
    id: "challenge-1",
    title: "7-Day Learning Streak",
    description:
      "Complete at least one study session every day for seven days.",
    category: "Consistency",
    target: 7,
    progress: 0,
    unit: "days",
    deadline: "",
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "challenge-2",
    title: "Complete 10 Study Sessions",
    description:
      "Build momentum by completing ten planned study sessions.",
    category: "Productivity",
    target: 10,
    progress: 0,
    unit: "sessions",
    deadline: "",
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "challenge-3",
    title: "Study for 300 Minutes",
    description:
      "Accumulate five hours of focused learning time.",
    category: "Focus",
    target: 300,
    progress: 0,
    unit: "minutes",
    deadline: "",
    completed: false,
    createdAt: new Date().toISOString(),
  },
];

const loadChallenges = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved === null) {
      return defaultChallenges;
    }

    const parsed = JSON.parse(saved);

    if (!Array.isArray(parsed)) {
      return defaultChallenges;
    }

    return parsed.filter(
      (challenge) =>
        challenge &&
        typeof challenge.id === "string" &&
        typeof challenge.title === "string" &&
        Number(challenge.target) > 0
    );
  } catch {
    return defaultChallenges;
  }
};

const createEmptyForm = () => ({
  title: "",
  description: "",
  category: "Productivity",
  target: "5",
  unit: "sessions",
  deadline: "",
});

const Challenges = () => {
  const [challenges, setChallenges] = useState(loadChallenges);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("All");
  const [form, setForm] = useState(createEmptyForm);
  const [error, setError] = useState("");
  const [storageError, setStorageError] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(challenges));
      // The previous storage error is cleared when a new challenge update succeeds.
    } catch {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStorageError(
        "Unable to save challenges. Your browser storage may be full."
      );
    }
  }, [challenges]);

  const activeCount = challenges.filter(
    (challenge) => !challenge.completed
  ).length;

  const completedCount = challenges.filter(
    (challenge) => challenge.completed
  ).length;

  const totalProgress = useMemo(() => {
    if (!challenges.length) return 0;

    const sum = challenges.reduce((total, challenge) => {
      const target = Number(challenge.target);
      const progress = Number(challenge.progress) || 0;

      if (!Number.isFinite(target) || target <= 0) {
        return total;
      }

      return (
        total +
        Math.min(100, Math.max(0, (progress / target) * 100))
      );
    }, 0);

    return Math.round(sum / challenges.length);
  }, [challenges]);

  const filteredChallenges = challenges.filter((challenge) => {
    if (filter === "Active") return !challenge.completed;
    if (filter === "Completed") return challenge.completed;
    return true;
  });

  const updateProgress = (id, value) => {
    setChallenges((previous) =>
      previous.map((challenge) => {
        if (challenge.id !== id) return challenge;

        const target = Number(challenge.target);
        const progress = Math.max(
          0,
          Math.min(target, Number(value) || 0)
        );

        return {
          ...challenge,
          progress,
          completed: progress >= target,
        };
      })
    );
  };

  const addChallenge = (event) => {
    event.preventDefault();
    setError("");

    const title = form.title.trim();
    const description = form.description.trim();
    const target = Number(form.target);

    if (title.length < 3 || title.length > 80) {
      setError("Challenge title must contain 3 to 80 characters.");
      return;
    }

    if (description.length > 240) {
      setError("Description cannot exceed 240 characters.");
      return;
    }

    if (
      !Number.isInteger(target) ||
      target < 1 ||
      target > 100000
    ) {
      setError("Target must be a whole number between 1 and 100000.");
      return;
    }

    const validCategories = [
      "Productivity",
      "Consistency",
      "Focus",
      "Learning",
      "Personal Growth",
    ];

    const validUnits = [
      "sessions",
      "minutes",
      "days",
      "topics",
      "questions",
      "chapters",
    ];

    if (!validCategories.includes(form.category)) {
      setError("Please select a valid category.");
      return;
    }

    if (!validUnits.includes(form.unit)) {
      setError("Please select a valid measurement.");
      return;
    }

    if (form.deadline) {
      const deadlineDate = new Date(`${form.deadline}T00:00:00`);
      const todayDate = new Date(`${getLocalDate()}T00:00:00`);

      if (
        Number.isNaN(deadlineDate.getTime()) ||
        deadlineDate < todayDate
      ) {
        setError("Deadline cannot be earlier than today.");
        return;
      }
    }

    const newChallenge = {
      id: `challenge-${Date.now()}`,
      title,
      description,
      category: form.category,
      target,
      progress: 0,
      unit: form.unit,
      deadline: form.deadline,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setChallenges((previous) => [newChallenge, ...previous]);
    setForm(createEmptyForm());
    setShowForm(false);
  };

  const deleteChallenge = (id) => {
    setChallenges((previous) =>
      previous.filter((challenge) => challenge.id !== id)
    );
  };

  const resetChallenge = (id) => {
    setChallenges((previous) =>
      previous.map((challenge) =>
        challenge.id === id
          ? { ...challenge, progress: 0, completed: false }
          : challenge
      )
    );
  };

  const formatDeadline = (deadline) => {
    if (!deadline) return "No deadline";

    const [year, month, day] = deadline.split("-").map(Number);
    const date = new Date(year, month - 1, day);

    if (Number.isNaN(date.getTime())) {
      return "Invalid deadline";
    }

    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const openForm = () => {
    setError("");
    setForm(createEmptyForm());
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setError("");
  };

  return (
    <div className="challenges-page">
      <section className="challenges-hero">
        <div className="challenges-hero-content">
          <span className="challenges-eyebrow">
            <Trophy size={15} />
            YOUR LEARNING MILESTONES
          </span>

          <h1>Turn your goals into achievements.</h1>

          <p>
            Set meaningful learning challenges, track your progress,
            and celebrate every milestone along the way.
          </p>

          <button
            className="challenge-primary-button"
            onClick={openForm}
          >
            <Plus size={17} />
            Create Challenge
          </button>
        </div>

        <div className="challenges-hero-art">
          <div className="challenge-trophy-circle">
            <Trophy size={66} strokeWidth={1.5} />
          </div>

          <div className="challenge-floating-star star-one">
            <Sparkles size={23} />
          </div>

          <div className="challenge-floating-star star-two">
            <Award size={21} />
          </div>
        </div>
      </section>

      <section className="challenges-stats">
        <div className="challenge-stat-card">
          <div className="challenge-stat-icon purple">
            <Target size={21} />
          </div>
          <div>
            <span>Total challenges</span>
            <strong>{challenges.length}</strong>
          </div>
        </div>

        <div className="challenge-stat-card">
          <div className="challenge-stat-icon blue">
            <Flag size={21} />
          </div>
          <div>
            <span>Active challenges</span>
            <strong>{activeCount}</strong>
          </div>
        </div>

        <div className="challenge-stat-card">
          <div className="challenge-stat-icon green">
            <CheckCircle2 size={21} />
          </div>
          <div>
            <span>Completed</span>
            <strong>{completedCount}</strong>
          </div>
        </div>

        <div className="challenge-stat-card">
          <div className="challenge-stat-icon orange">
            <Flame size={21} />
          </div>
          <div>
            <span>Overall progress</span>
            <strong>{totalProgress}%</strong>
          </div>
        </div>
      </section>

      {storageError && (
        <div className="challenge-form-error" role="alert">
          {storageError}
        </div>
      )}

      <section className="challenges-main-section">
        <div className="challenges-heading">
          <div>
            <h2>Your challenges</h2>
            <p>Make consistent progress, one step at a time.</p>
          </div>

          <div className="challenge-filters">
            {["All", "Active", "Completed"].map((item) => (
              <button
                key={item}
                className={filter === item ? "active" : ""}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {filteredChallenges.length === 0 ? (
          <div className="challenges-empty">
            <div className="challenges-empty-icon">
              <Trophy size={30} />
            </div>

            <h3>No challenges found</h3>

            <p>
              {filter === "Completed"
                ? "Complete a challenge to see it here."
                : "Create your first learning challenge and start making progress."}
            </p>

            {filter !== "Completed" && (
              <button
                className="challenge-primary-button"
                onClick={openForm}
              >
                <Plus size={16} />
                Create Challenge
              </button>
            )}
          </div>
        ) : (
          <div className="challenges-grid">
            {filteredChallenges.map((challenge) => {
              const progressPercent = Math.min(
                100,
                Math.round(
                  (Number(challenge.progress) /
                    Number(challenge.target)) *
                    100
                )
              );

              return (
                <article
                  className={`challenge-card ${
                    challenge.completed ? "completed" : ""
                  }`}
                  key={challenge.id}
                >
                  <div className="challenge-card-top">
                    <span className="challenge-category">
                      {challenge.category}
                    </span>

                    <button
                      className="challenge-delete-button"
                      onClick={() => deleteChallenge(challenge.id)}
                      aria-label={`Delete ${challenge.title}`}
                      title="Delete challenge"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="challenge-card-icon">
                    {challenge.completed ? (
                      <CheckCircle2 size={25} />
                    ) : (
                      <Target size={25} />
                    )}
                  </div>

                  <h3>{challenge.title}</h3>

                  <p className="challenge-description">
                    {challenge.description ||
                      "Keep working towards your goal."}
                  </p>

                  <div className="challenge-progress-info">
                    <span>Progress</span>
                    <strong>{progressPercent}%</strong>
                  </div>

                  <div
                    className="challenge-progress-track"
                    role="progressbar"
                    aria-valuenow={progressPercent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${challenge.title} progress`}
                  >
                    <div
                      className="challenge-progress-fill"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>

                  <div className="challenge-progress-values">
                    <strong>
                      {challenge.progress} / {challenge.target}{" "}
                      {challenge.unit}
                    </strong>

                    <span>{formatDeadline(challenge.deadline)}</span>
                  </div>

                  {!challenge.completed ? (
                    <div className="challenge-update-area">
                      <label htmlFor={`progress-${challenge.id}`}>
                        Update your progress
                      </label>

                      <input
                        id={`progress-${challenge.id}`}
                        type="range"
                        min="0"
                        max={challenge.target}
                        step="1"
                        value={challenge.progress}
                        onChange={(event) =>
                          updateProgress(
                            challenge.id,
                            event.target.value
                          )
                        }
                      />

                      <div className="challenge-card-actions">
                        <button
                          className="challenge-increment-button"
                          onClick={() =>
                            updateProgress(
                              challenge.id,
                              Number(challenge.progress) + 1
                            )
                          }
                        >
                          <Plus size={15} />
                          Add 1 {challenge.unit}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="challenge-completed-message">
                      <CheckCircle2 size={16} />
                      Challenge completed!

                      <button
                        onClick={() => resetChallenge(challenge.id)}
                      >
                        Reset
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>

      <div className="challenges-tip">
        <Sparkles size={20} />
        <div>
          <strong>Small steps create big results.</strong>
          <span>
            Choose realistic targets and update your progress regularly.
            Your challenges are saved in this browser.
          </span>
        </div>
      </div>

      {showForm && (
        <div
          className="challenge-modal-overlay"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeForm();
            }
          }}
        >
          <div
            className="challenge-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="challenge-modal-title"
          >
            <div className="challenge-modal-header">
              <div>
                <span>NEW MILESTONE</span>
                <h2 id="challenge-modal-title">
                  Create a challenge
                </h2>
              </div>

              <button
                type="button"
                onClick={closeForm}
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={addChallenge}>
              <div className="challenge-form-group">
                <label htmlFor="challenge-title">
                  Challenge title *
                </label>

                <input
                  id="challenge-title"
                  type="text"
                  minLength={3}
                  maxLength={80}
                  placeholder="e.g. Complete 5 SQL practice sessions"
                  value={form.title}
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      title: event.target.value,
                    }))
                  }
                  required
                />
              </div>

              <div className="challenge-form-group">
                <label htmlFor="challenge-description">
                  Description
                </label>

                <textarea
                  id="challenge-description"
                  rows="3"
                  maxLength={240}
                  placeholder="What do you want to accomplish?"
                  value={form.description}
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      description: event.target.value,
                    }))
                  }
                />
              </div>

              <div className="challenge-form-row">
                <div className="challenge-form-group">
                  <label htmlFor="challenge-category">
                    Category
                  </label>

                  <select
                    id="challenge-category"
                    value={form.category}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        category: event.target.value,
                      }))
                    }
                  >
                    <option>Productivity</option>
                    <option>Consistency</option>
                    <option>Focus</option>
                    <option>Learning</option>
                    <option>Personal Growth</option>
                  </select>
                </div>

                <div className="challenge-form-group">
                  <label htmlFor="challenge-target">
                    Target *
                  </label>

                  <input
                    id="challenge-target"
                    type="number"
                    min="1"
                    max="100000"
                    step="1"
                    value={form.target}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        target: event.target.value,
                      }))
                    }
                    required
                  />
                </div>
              </div>

              <div className="challenge-form-row">
                <div className="challenge-form-group">
                  <label htmlFor="challenge-unit">
                    Measure
                  </label>

                  <select
                    id="challenge-unit"
                    value={form.unit}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        unit: event.target.value,
                      }))
                    }
                  >
                    <option value="sessions">Sessions</option>
                    <option value="minutes">Minutes</option>
                    <option value="days">Days</option>
                    <option value="topics">Topics</option>
                    <option value="questions">Questions</option>
                    <option value="chapters">Chapters</option>
                  </select>
                </div>

                <div className="challenge-form-group">
                  <label htmlFor="challenge-deadline">
                    Deadline
                  </label>

                  <input
                    id="challenge-deadline"
                    type="date"
                    min={getLocalDate()}
                    value={form.deadline}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        deadline: event.target.value,
                      }))
                    }
                  />
                </div>
              </div>

              {error && (
                <p className="challenge-form-error" role="alert">
                  {error}
                </p>
              )}

              <div className="challenge-modal-actions">
                <button
                  type="button"
                  className="challenge-cancel-button"
                  onClick={closeForm}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="challenge-primary-button"
                >
                  <Plus size={16} />
                  Create Challenge
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Challenges;