
import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Plus,
  Search,
  Filter,
  CalendarDays,
  Clock,
  CheckCircle2,
  AlertCircle,
  Target,
  Brain,
  X,
  Save,
  Trash2,
  RotateCcw,
  Pencil,
  RefreshCw,
} from "lucide-react";
import "./Revision.css";

const STORAGE_KEY = "studyflow_revision_topics";

const todayKey = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const emptyForm = {
  subject: "",
  topic: "",
  revisionDate: todayKey(),
  difficulty: "Medium",
  notes: "",
};

const readTopics = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const getTopicStatus = (item) => {
  if (item.status === "Completed") return "Completed";
  if (item.revisionDate < todayKey()) return "Overdue";
  if (item.revisionDate === todayKey()) return "Due";
  return "Scheduled";
};

const formatDate = (value) => {
  if (!value) return "No date";

  const [year, month, day] = value.split("-").map(Number);

  return new Date(year, month - 1, day).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const Revision = () => {
  const [topics, setTopics] = useState(readTopics);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(topics));
    } catch (storageError) {
      console.error("Unable to save revision topics:", storageError);
    }
  }, [topics]);

  const stats = useMemo(() => {
    const completed = topics.filter(
      (item) => item.status === "Completed"
    ).length;

    const pending = topics.length - completed;

    const due = topics.filter(
      (item) => getTopicStatus(item) === "Due"
    ).length;

    const overdue = topics.filter(
      (item) => getTopicStatus(item) === "Overdue"
    ).length;

    return {
      total: topics.length,
      completed,
      pending,
      due,
      overdue,
    };
  }, [topics]);

  const filteredTopics = useMemo(() => {
    const query = search.trim().toLowerCase();

    return topics
      .filter((item) => {
        const matchesSearch =
          !query ||
          String(item.topic || "").toLowerCase().includes(query) ||
          String(item.subject || "").toLowerCase().includes(query) ||
          String(item.notes || "").toLowerCase().includes(query);

        const status = getTopicStatus(item);

        const matchesFilter =
          filter === "All" ||
          (filter === "Pending" && item.status !== "Completed") ||
          (filter === "Completed" && item.status === "Completed") ||
          (filter === "Due" && status === "Due") ||
          (filter === "Overdue" && status === "Overdue");

        return matchesSearch && matchesFilter;
      })
      .sort((a, b) => {
        if (a.status === "Completed" && b.status !== "Completed") return 1;
        if (b.status === "Completed" && a.status !== "Completed") return -1;

        return (a.revisionDate || "").localeCompare(b.revisionDate || "");
      });
  }, [topics, search, filter]);

  const openAddModal = () => {
    setEditingId(null);
    setForm({ ...emptyForm, revisionDate: todayKey() });
    setError("");
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingId(item.id);

    setForm({
      subject: item.subject || "",
      topic: item.topic || "",
      revisionDate: item.revisionDate || todayKey(),
      difficulty: item.difficulty || "Medium",
      notes: item.notes || "",
    });

    setError("");
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingId(null);
    setForm({ ...emptyForm, revisionDate: todayKey() });
    setError("");
  };

  const handleSave = (event) => {
    event.preventDefault();
    setError("");

    if (!form.subject.trim() || !form.topic.trim() || !form.revisionDate) {
      setError("Please complete all required fields.");
      return;
    }

    if (form.subject.trim().length < 2 || form.topic.trim().length < 2) {
      setError("Subject and topic must contain at least 2 characters.");
      return;
    }

    if (editingId) {
      setTopics((previous) =>
        previous.map((item) =>
          item.id === editingId
            ? {
                ...item,
                ...form,
                subject: form.subject.trim(),
                topic: form.topic.trim(),
                notes: form.notes.trim(),
              }
            : item
        )
      );
    } else {
      setTopics((previous) => [
        ...previous,
        {
          id:
            globalThis.crypto?.randomUUID?.() ||
            `${Date.now()}-${Math.random().toString(36).slice(2)}`,
          ...form,
          subject: form.subject.trim(),
          topic: form.topic.trim(),
          notes: form.notes.trim(),
          status: "Pending",
          createdAt: new Date().toISOString(),
        },
      ]);
    }

    closeModal();
  };

  const toggleCompletion = (id) => {
    setTopics((previous) =>
      previous.map((item) =>
        item.id === id
          ? {
              ...item,
              status:
                item.status === "Completed" ? "Pending" : "Completed",
              completedAt:
                item.status === "Completed" ? null : new Date().toISOString(),
            }
          : item
      )
    );
  };

  const deleteTopic = (id) => {
    if (!window.confirm("Delete this revision topic?")) return;

    setTopics((previous) => previous.filter((item) => item.id !== id));
  };

  return (
    <div className="revision-page">
      <section className="revision-hero">
        <div className="revision-hero-content">
          <span className="revision-eyebrow">
            <Brain size={15} />
            SMART REVISION PLANNER
          </span>

          <h1>Remember more. Revise smarter.</h1>

          <p>
            Organize your revision topics, plan your revision dates,
            track difficult subjects and build a consistent learning habit.
          </p>

          <button
            type="button"
            className="revision-primary-button"
            onClick={openAddModal}
          >
            <Plus size={17} />
            Add Revision Topic
          </button>
        </div>

        <div className="revision-hero-icon">
          <div className="revision-hero-orbit orbit-one" />
          <div className="revision-hero-orbit orbit-two" />
          <BookOpen size={65} />
        </div>
      </section>

      <section className="revision-stats">
        <div className="revision-stat-card">
          <div className="revision-stat-icon purple">
            <BookOpen size={21} />
          </div>
          <div>
            <span>Total topics</span>
            <h2>{stats.total}</h2>
          </div>
        </div>

        <div className="revision-stat-card">
          <div className="revision-stat-icon orange">
            <Clock size={21} />
          </div>
          <div>
            <span>Pending topics</span>
            <h2>{stats.pending}</h2>
          </div>
        </div>

        <div className="revision-stat-card">
          <div className="revision-stat-icon green">
            <CheckCircle2 size={21} />
          </div>
          <div>
            <span>Completed</span>
            <h2>{stats.completed}</h2>
          </div>
        </div>

        <div className="revision-stat-card">
          <div className="revision-stat-icon blue">
            <AlertCircle size={21} />
          </div>
          <div>
            <span>Overdue</span>
            <h2>{stats.overdue}</h2>
          </div>
        </div>
      </section>

      <section className="revision-method-panel">
        <div className="revision-method-heading">
          <div className="revision-method-icon">
            <RefreshCw size={21} />
          </div>
          <div>
            <h3>Spaced Revision Method</h3>
            <p>Use regular revision intervals to reinforce learning.</p>
          </div>
        </div>

        <div className="revision-timeline">
          {[
            ["Day 1", "First review"],
            ["Day 3", "Recall"],
            ["Day 7", "Reinforce"],
            ["Day 14", "Practice"],
            ["Day 30", "Long-term"],
          ].map(([day, description], index) => (
            <div className="revision-timeline-step" key={day}>
              <div className="revision-timeline-dot">{index + 1}</div>
              <strong>{day}</strong>
              <span>{description}</span>
            </div>
          ))}
        </div>

        <p className="revision-method-note">
          <Target size={15} />
          Tip: Add your own revision dates and revisit difficult topics
          regularly. These intervals are a suggested learning routine.
        </p>
      </section>

      <section className="revision-list-section">
        <div className="revision-section-heading">
          <div>
            <span className="revision-section-eyebrow">
              <CalendarDays size={13} />
              YOUR REVISION SCHEDULE
            </span>
            <h2>Revision Topics</h2>
            <p>Manage your subjects, topics and revision progress.</p>
          </div>

          <button
            type="button"
            className="revision-add-button"
            onClick={openAddModal}
          >
            <Plus size={16} />
            Add Topic
          </button>
        </div>

        <div className="revision-toolbar">
          <div className="revision-search">
            <Search size={17} />
            <input
              type="search"
              placeholder="Search subjects, topics or notes..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="revision-filter">
            <Filter size={16} />
            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              aria-label="Filter revision topics"
            >
              <option value="All">All topics</option>
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
              <option value="Due">Due today</option>
              <option value="Overdue">Overdue</option>
            </select>
          </div>
        </div>

        {error && !modalOpen && (
          <p className="revision-form-error" role="alert">
            {error}
          </p>
        )}

        {filteredTopics.length > 0 ? (
          <div className="revision-list">
            {filteredTopics.map((item) => {
              const status = getTopicStatus(item);

              return (
                <article className="revision-card" key={item.id}>
                  <div className="revision-card-main">
                    <div className="revision-card-icon">
                      <BookOpen size={21} />
                    </div>

                    <div className="revision-card-content">
                      <div className="revision-card-title-row">
                        <h3>{item.topic}</h3>
                        <span
                          className={`revision-status ${
                            status === "Due"
                              ? "due"
                              : status === "Overdue"
                                ? "overdue"
                                : "scheduled"
                          }`}
                        >
                          {status}
                        </span>
                      </div>

                      <span className="revision-subject">
                        {item.subject}
                      </span>

                      {item.notes && (
                        <p className="revision-notes">{item.notes}</p>
                      )}

                      <div className="revision-card-meta">
                        <span>
                          <CalendarDays size={13} />
                          {formatDate(item.revisionDate)}
                        </span>

                        <span
                          className={`revision-difficulty ${
                            item.difficulty?.toLowerCase() || "medium"
                          }`}
                        >
                          {item.difficulty}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="revision-card-actions">
                    <button
                      type="button"
                      className="revision-reset-button"
                      onClick={() => openEditModal(item)}
                      title="Edit topic"
                      aria-label={`Edit ${item.topic}`}
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      type="button"
                      className={
                        item.status === "Completed"
                          ? "revision-reset-button"
                          : "revision-complete-button"
                      }
                      onClick={() => toggleCompletion(item.id)}
                      title={
                        item.status === "Completed"
                          ? "Mark as pending"
                          : "Mark as completed"
                      }
                    >
                      {item.status === "Completed" ? (
                        <>
                          <RotateCcw size={15} />
                          Pending
                        </>
                      ) : (
                        <>
                          <CheckCircle2 size={15} />
                          Complete
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      className="revision-delete-button"
                      onClick={() => deleteTopic(item.id)}
                      title="Delete topic"
                      aria-label={`Delete ${item.topic}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="revision-empty">
            <div className="revision-empty-icon">
              <BookOpen size={30} />
            </div>
            <h3>
              {topics.length === 0
                ? "No revision topics yet"
                : "No matching topics found"}
            </h3>
            <p>
              {topics.length === 0
                ? "Start organizing your learning. Add your first topic and set a revision date."
                : "Try another search term or change your selected filter."}
            </p>
            {topics.length === 0 && (
              <button type="button" onClick={openAddModal}>
                <Plus size={16} />
                Add Your First Topic
              </button>
            )}
          </div>
        )}
      </section>

      {modalOpen && (
        <div
          className="revision-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <div
            className="revision-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="revision-modal-title"
          >
            <div className="revision-modal-header">
              <div>
                <span className="revision-section-eyebrow">
                  <BookOpen size={13} />
                  REVISION DETAILS
                </span>
                <h2 id="revision-modal-title">
                  {editingId ? "Edit Revision Topic" : "Add Revision Topic"}
                </h2>
                <p>Enter the topic you want to revise.</p>
              </div>

              <button
                type="button"
                className="revision-modal-close"
                onClick={closeModal}
                aria-label="Close form"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave}>
              <div className="revision-form-group">
                <label htmlFor="revision-subject">Subject *</label>
                <input
                  id="revision-subject"
                  type="text"
                  placeholder="e.g. Mathematics"
                  value={form.subject}
                  onChange={(event) =>
                    setForm({ ...form, subject: event.target.value })
                  }
                  maxLength={80}
                  required
                />
              </div>

              <div className="revision-form-group">
                <label htmlFor="revision-topic">Topic *</label>
                <input
                  id="revision-topic"
                  type="text"
                  placeholder="e.g. Linear Algebra"
                  value={form.topic}
                  onChange={(event) =>
                    setForm({ ...form, topic: event.target.value })
                  }
                  maxLength={120}
                  required
                />
              </div>

              <div className="revision-form-row">
                <div className="revision-form-group">
                  <label htmlFor="revision-date">Revision date *</label>
                  <input
                    id="revision-date"
                    type="date"
                    value={form.revisionDate}
                    onChange={(event) =>
                      setForm({ ...form, revisionDate: event.target.value })
                    }
                    required
                  />
                </div>

                <div className="revision-form-group">
                  <label htmlFor="revision-difficulty">Difficulty</label>
                  <select
                    id="revision-difficulty"
                    value={form.difficulty}
                    onChange={(event) =>
                      setForm({ ...form, difficulty: event.target.value })
                    }
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
              </div>

              <div className="revision-form-group">
                <label htmlFor="revision-notes">Notes (optional)</label>
                <textarea
                  id="revision-notes"
                  placeholder="Add key points or what you need to practice..."
                  value={form.notes}
                  onChange={(event) =>
                    setForm({ ...form, notes: event.target.value })
                  }
                  maxLength={500}
                />
              </div>

              {error && (
                <p className="revision-form-error" role="alert">
                  {error}
                </p>
              )}

              <div className="revision-modal-actions">
                <button
                  type="button"
                  className="revision-cancel-button"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button type="submit" className="revision-save-button">
                  <Save size={15} />
                  {editingId ? "Save Changes" : "Add Topic"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Revision;
