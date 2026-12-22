
import { useEffect, useMemo, useState } from "react";
import {
  Brain,
  Plus,
  Search,
  Filter,
  AlertCircle,
  TrendingUp,
  CheckCircle2,
  Pencil,
  Trash2,
  X,
  Lightbulb,
  BookOpen,
  Sparkles,
} from "lucide-react";
import "./WeakTopics.css";

const STORAGE_KEY = "studyflow_weak_topics";

const initialTopics = [
  {
    id: 1,
    title: "Python List Comprehensions",
    subject: "Python",
    difficulty: "Medium",
    confidence: 35,
    status: "Needs Revision",
    notes: "Practice filtering and transforming lists.",
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: "SQL Joins and Subqueries",
    subject: "SQL",
    difficulty: "High",
    confidence: 45,
    status: "Needs Revision",
    notes: "Revise INNER, LEFT, RIGHT joins and nested queries.",
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    title: "Machine Learning Evaluation Metrics",
    subject: "Machine Learning",
    difficulty: "High",
    confidence: 65,
    status: "Practicing",
    notes: "Understand precision, recall, F1-score and confusion matrix.",
    createdAt: new Date().toISOString(),
  },
];

const getStatus = (confidence) => {
  if (confidence >= 85) return "Mastered";
  if (confidence >= 50) return "Practicing";
  return "Needs Revision";
};

const normalizeTopics = (savedTopics) => {
  if (!Array.isArray(savedTopics)) return initialTopics;

  return savedTopics
    .filter(
      (topic) =>
        topic &&
        typeof topic === "object" &&
        topic.id !== undefined &&
        typeof topic.title === "string" &&
        typeof topic.subject === "string"
    )
    .map((topic) => {
      const confidence = Math.min(
        100,
        Math.max(0, Number(topic.confidence) || 0)
      );

      return {
        ...topic,
        title: topic.title,
        subject: topic.subject,
        difficulty: ["Easy", "Medium", "High"].includes(
          topic.difficulty
        )
          ? topic.difficulty
          : "Medium",
        confidence,
        status: getStatus(confidence),
        notes: typeof topic.notes === "string" ? topic.notes : "",
        createdAt: topic.createdAt || new Date().toISOString(),
      };
    });
};

const loadTopics = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    return saved
      ? normalizeTopics(JSON.parse(saved))
      : initialTopics;
  } catch (error) {
    console.error("Unable to load weak topics:", error);
    return initialTopics;
  }
};

const WeakTopics = () => {
  const [topics, setTopics] = useState(loadTopics);

  const [search, setSearch] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formError, setFormError] = useState("");

  const emptyForm = {
    title: "",
    subject: "",
    difficulty: "Medium",
    confidence: 30,
    notes: "",
  };

  const [form, setForm] = useState({ ...emptyForm });

  // Persist topics whenever the list changes.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(topics));
    } catch (error) {
      console.error("Unable to save weak topics:", error);
    }
  }, [topics]);

  // Available subjects for filtering.
  const subjects = useMemo(
    () => [
      "All",
      ...new Set(
        topics
          .map((topic) => topic.subject)
          .filter(Boolean)
      ),
    ],
    [topics]
  );

  // Search and filter topics.
  const filteredTopics = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    return topics.filter((topic) => {
      const matchesSearch =
        String(topic.title || "")
          .toLowerCase()
          .includes(searchValue) ||
        String(topic.subject || "")
          .toLowerCase()
          .includes(searchValue);

      const matchesSubject =
        subjectFilter === "All" ||
        topic.subject === subjectFilter;

      const matchesStatus =
        statusFilter === "All" ||
        topic.status === statusFilter;

      return matchesSearch && matchesSubject && matchesStatus;
    });
  }, [topics, search, subjectFilter, statusFilter]);

  // Calculate topic statistics.
  const stats = useMemo(
    () => ({
      total: topics.length,
      needsRevision: topics.filter(
        (topic) => topic.status === "Needs Revision"
      ).length,
      practicing: topics.filter(
        (topic) => topic.status === "Practicing"
      ).length,
      mastered: topics.filter(
        (topic) => topic.status === "Mastered"
      ).length,
    }),
    [topics]
  );

  // Calculate average confidence.
  const overallConfidence = useMemo(() => {
    if (!topics.length) return 0;

    return Math.round(
      topics.reduce(
        (sum, topic) => sum + (Number(topic.confidence) || 0),
        0
      ) / topics.length
    );
  }, [topics]);

  const openAddForm = () => {
    setEditingId(null);
    setForm({ ...emptyForm });
    setFormError("");
    setShowForm(true);
  };

  const openEditForm = (topic) => {
    setEditingId(topic.id);

    setForm({
      title: topic.title || "",
      subject: topic.subject || "",
      difficulty: topic.difficulty || "Medium",
      confidence: Number(topic.confidence) || 0,
      notes: topic.notes || "",
    });

    setFormError("");
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm({ ...emptyForm });
    setFormError("");
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]:
        name === "confidence"
          ? Math.min(100, Math.max(0, Number(value) || 0))
          : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const title = form.title.trim();
    const subject = form.subject.trim();

    if (!title || !subject) {
      setFormError("Please enter both a topic name and subject.");
      return;
    }

    const confidence = Math.min(
      100,
      Math.max(0, Number(form.confidence) || 0)
    );

    if (editingId !== null) {
      setTopics((previous) =>
        previous.map((topic) =>
          topic.id === editingId
            ? {
                ...topic,
                ...form,
                title,
                subject,
                confidence,
                status: getStatus(confidence),
              }
            : topic
        )
      );
    } else {
      setTopics((previous) => [
        {
          id: Date.now(),
          ...form,
          title,
          subject,
          confidence,
          status: getStatus(confidence),
          createdAt: new Date().toISOString(),
        },
        ...previous,
      ]);
    }

    closeForm();
  };

  // Update confidence and automatically update status.
  const updateConfidence = (id, confidence) => {
    const safeConfidence = Math.min(
      100,
      Math.max(0, Number(confidence) || 0)
    );

    setTopics((previous) =>
      previous.map((topic) =>
        topic.id === id
          ? {
              ...topic,
              confidence: safeConfidence,
              status: getStatus(safeConfidence),
            }
          : topic
      )
    );
  };

  const deleteTopic = (id) => {
    if (!window.confirm("Are you sure you want to delete this topic?")) {
      return;
    }

    setTopics((previous) =>
      previous.filter((topic) => topic.id !== id)
    );
  };

  return (
    <main className="weak-topics-page">
      <section className="weak-hero">
        <div>
          <span className="weak-eyebrow">
            <Sparkles size={13} />
            PERSONALIZED LEARNING
          </span>

          <h1>Weak Topics Tracker</h1>

          <p>
            Turn learning gaps into strengths. Identify difficult concepts,
            monitor your confidence, and track your progress.
          </p>
        </div>

        <div className="weak-hero-icon">
          <Brain size={43} />
        </div>
      </section>

      <section className="weak-stats-grid">
        <article className="weak-stat-card">
          <div className="weak-stat-icon purple">
            <BookOpen size={21} />
          </div>
          <div>
            <p>Total Topics</p>
            <strong>{stats.total}</strong>
          </div>
        </article>

        <article className="weak-stat-card">
          <div className="weak-stat-icon red">
            <AlertCircle size={21} />
          </div>
          <div>
            <p>Needs Revision</p>
            <strong>{stats.needsRevision}</strong>
          </div>
        </article>

        <article className="weak-stat-card">
          <div className="weak-stat-icon orange">
            <TrendingUp size={21} />
          </div>
          <div>
            <p>Practicing</p>
            <strong>{stats.practicing}</strong>
          </div>
        </article>

        <article className="weak-stat-card">
          <div className="weak-stat-icon green">
            <CheckCircle2 size={21} />
          </div>
          <div>
            <p>Mastered</p>
            <strong>{stats.mastered}</strong>
          </div>
        </article>
      </section>

      <section className="weak-overview-panel">
        <div className="weak-overview-heading">
          <div>
            <h2>Learning Confidence</h2>
            <p>Your average confidence across all tracked topics</p>
          </div>
          <strong>{overallConfidence}%</strong>
        </div>

        <div
          className="weak-overview-track"
          role="progressbar"
          aria-valuenow={overallConfidence}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Overall learning confidence"
        >
          <div
            className="weak-overview-fill"
            style={{ width: `${overallConfidence}%` }}
          />
        </div>

        <div className="weak-overview-footer">
          <span>Keep practicing to improve your confidence</span>
          <span>{stats.mastered} of {stats.total} mastered</span>
        </div>
      </section>

      <section className="weak-list-section">
        <div className="weak-list-heading">
          <div>
            <h2>Your Learning Gaps</h2>
            <p>Manage topics and update your progress as you learn.</p>
          </div>

          <button
            type="button"
            className="weak-add-button"
            onClick={openAddForm}
          >
            <Plus size={16} />
            Add Topic
          </button>
        </div>

        <div className="weak-filters">
          <div className="weak-search">
            <Search size={17} />
            <input
              type="search"
              placeholder="Search topics or subjects..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="weak-filter-control">
            <Filter size={15} />
            <select
              value={subjectFilter}
              onChange={(event) => setSubjectFilter(event.target.value)}
              aria-label="Filter by subject"
            >
              {subjects.map((subject) => (
                <option key={subject} value={subject}>
                  {subject === "All" ? "All Subjects" : subject}
                </option>
              ))}
            </select>
          </div>

          <div className="weak-filter-control">
            <Filter size={15} />
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              aria-label="Filter by status"
            >
              <option value="All">All Statuses</option>
              <option value="Needs Revision">Needs Revision</option>
              <option value="Practicing">Practicing</option>
              <option value="Mastered">Mastered</option>
            </select>
          </div>
        </div>

        <div className="weak-topic-list">
          {filteredTopics.length === 0 ? (
            <div className="weak-empty-state">
              <BookOpen size={35} />
              <h3>No topics found</h3>
              <p>
                Try changing your search or filters, or add a new topic to
                start tracking your learning progress.
              </p>
              <button
                type="button"
                className="weak-add-button"
                onClick={openAddForm}
              >
                <Plus size={15} />
                Add Your First Topic
              </button>
            </div>
          ) : (
            filteredTopics.map((topic) => (
              <article className="weak-topic-card" key={topic.id}>
                <div className="weak-topic-title-row">
                  <div>
                    <span className="weak-subject-label">
                      {topic.subject}
                    </span>
                    <h3>{topic.title}</h3>
                  </div>

                  <span
                    className={`weak-difficulty ${
                      (topic.difficulty || "Medium").toLowerCase()
                    }`}
                  >
                    {topic.difficulty} Difficulty
                  </span>
                </div>

                {topic.notes && (
                  <p className="weak-topic-notes">{topic.notes}</p>
                )}

                <div className="weak-topic-progress-heading">
                  <span>Learning confidence</span>
                  <strong>{topic.confidence}%</strong>
                </div>

                <div
                  className="weak-topic-progress-track"
                  role="progressbar"
                  aria-valuenow={topic.confidence}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${topic.title} confidence`}
                >
                  <div
                    className="weak-topic-progress-fill"
                    style={{ width: `${topic.confidence}%` }}
                  />
                </div>

                <div className="weak-topic-actions">
                  <label className="weak-status-select">
                    <span>Current status</span>
                    <select
                      value={topic.status}
                      onChange={(event) => {
                        const status = event.target.value;

                        const confidence =
                          status === "Mastered"
                            ? 100
                            : status === "Practicing"
                              ? Math.max(50, topic.confidence)
                              : Math.min(49, topic.confidence);

                        updateConfidence(topic.id, confidence);
                      }}
                    >
                      <option>Needs Revision</option>
                      <option>Practicing</option>
                      <option>Mastered</option>
                    </select>
                  </label>

                  <label className="weak-confidence-control">
                    <span>Adjust confidence</span>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={topic.confidence}
                      onChange={(event) =>
                        updateConfidence(
                          topic.id,
                          Number(event.target.value)
                        )
                      }
                    />
                  </label>

                  <div className="weak-card-buttons">
                    <button
                      type="button"
                      title="Edit topic"
                      aria-label={`Edit ${topic.title}`}
                      onClick={() => openEditForm(topic)}
                    >
                      <Pencil size={15} />
                    </button>

                    <button
                      type="button"
                      title="Delete topic"
                      aria-label={`Delete ${topic.title}`}
                      onClick={() => deleteTopic(topic.id)}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                <span className="weak-updated">
                  {topic.status === "Mastered"
                    ? "Excellent work — topic mastered!"
                    : topic.status === "Practicing"
                      ? "You're making progress. Keep going!"
                      : "This topic needs more revision."}
                </span>
              </article>
            ))
          )}
        </div>
      </section>

      <section className="weak-tip">
        <Lightbulb size={21} />
        <div>
          <strong>Study smarter, not harder</strong>
          <p>
            Focus on topics with lower confidence first. Try active recall,
            practice questions, and spaced repetition. Update your confidence
            after each revision session.
          </p>
        </div>
      </section>

      {showForm && (
        <div
          className="weak-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeForm();
          }}
        >
          <section
            className="weak-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="weak-modal-title"
          >
            <div className="weak-modal-heading">
              <div>
                <span>PERSONAL LEARNING TRACKER</span>
                <h2 id="weak-modal-title">
                  {editingId !== null ? "Edit Topic" : "Add Weak Topic"}
                </h2>
              </div>

              <button
                type="button"
                className="weak-modal-close"
                onClick={closeForm}
                aria-label="Close form"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>
                Topic Name
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g. Python Functions"
                  required
                  maxLength={100}
                />
              </label>

              <label>
                Subject
                <input
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="e.g. Python"
                  required
                  maxLength={60}
                />
              </label>

              <div className="weak-form-row">
                <label>
                  Difficulty
                  <select
                    name="difficulty"
                    value={form.difficulty}
                    onChange={handleChange}
                  >
                    <option>Easy</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </label>

                <label>
                  Confidence: {form.confidence}%
                  <input
                    type="range"
                    name="confidence"
                    min="0"
                    max="100"
                    value={form.confidence}
                    onChange={handleChange}
                  />
                </label>
              </div>

              <label>
                Learning Notes
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="What do you find difficult about this topic?"
                  rows={4}
                  maxLength={500}
                />
              </label>

              {formError && (
                <p className="weak-form-error">{formError}</p>
              )}

              <div className="weak-modal-actions">
                <button
                  type="button"
                  className="weak-cancel-button"
                  onClick={closeForm}
                >
                  Cancel
                </button>

                <button type="submit" className="weak-save-button">
                  {editingId !== null ? "Save Changes" : "Add Topic"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
};

export default WeakTopics;
