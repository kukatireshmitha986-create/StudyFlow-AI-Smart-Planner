
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  Clock3,
  BookOpen,
  Plus,
  Pencil,
  Trash2,
  RefreshCw,
  CheckCircle2,
  Circle,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Target,
  Bell,
} from "lucide-react";

import "./StudyPlanner.css";

import api from "../services/api";
import SessionForm from "../components/SessionForm";
import EditSessionForm from "../components/EditSessionForm";

const getLocalDate = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const getDateKey = (date) => {
  if (!date) return "";
  return String(date).slice(0, 10);
};

const formatDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

const formatDuration = (minutes) => {
  const total = Math.max(0, Number(minutes) || 0);
  const hours = Math.floor(total / 60);
  const remaining = total % 60;

  if (hours && remaining) return `${hours}h ${remaining}m`;
  if (hours) return `${hours}h`;

  return `${remaining}m`;
};

const StudyPlanner = () => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingSession, setEditingSession] = useState(null);
  const [selectedDate, setSelectedDate] = useState(getLocalDate());
  const [deletingId, setDeletingId] = useState(null);

  // Fetch sessions from the authenticated backend.
  const fetchSessions = useCallback(async () => {
    try {
      const response = await api.get("/sessions");

      setSessions(response.data.sessions || []);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to load your study plan."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchSessions();
  }, [fetchSessions]);

  // Filter sessions by selected date.
  const selectedSessions = useMemo(() => {
    return sessions
      .filter(
        (session) =>
          getDateKey(session.studyDate) === selectedDate
      )
      .sort((a, b) =>
        (a.reminderTime || "").localeCompare(
          b.reminderTime || ""
        )
      );
  }, [sessions, selectedDate]);

  // Calculate daily statistics.
  const completedCount = selectedSessions.filter(
    (session) => session.status === "Completed"
  ).length;

  const pendingCount = selectedSessions.length - completedCount;

  const plannedMinutes = selectedSessions.reduce(
    (total, session) =>
      total + (Number(session.duration) || 0),
    0
  );

  const completedMinutes = selectedSessions.reduce(
    (total, session) =>
      session.status === "Completed"
        ? total + (Number(session.duration) || 0)
        : total,
    0
  );

  const completionRate = selectedSessions.length
    ? Math.round(
        (completedCount / selectedSessions.length) * 100
      )
    : 0;

  // Navigate between dates.
  const changeDate = (amount) => {
    const date = new Date(`${selectedDate}T00:00:00`);
    date.setDate(date.getDate() + amount);
    setSelectedDate(getLocalDate(date));
  };

  const goToToday = () => {
    setSelectedDate(getLocalDate());
  };

  // Delete a study session.
  const handleDelete = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this study session?"
      )
    ) {
      return;
    }

    try {
      setDeletingId(id);
      setError("");

      await api.delete(`/sessions/${id}`);

      setSessions((previous) =>
        previous.filter((session) => session._id !== id)
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to delete this session."
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="study-planner-page">
      {/* Hero section */}
      <section className="planner-hero">
        <div className="planner-hero-content">
          <span className="planner-eyebrow">
            <Sparkles size={15} />
            SMART STUDY PLANNING
          </span>

          <h1>Your Study Planner</h1>

          <p>
            Turn your academic goals into manageable study
            sessions. Plan your day, stay consistent, and
            track your progress.
          </p>

          <button
            type="button"
            className="planner-primary-button"
            onClick={() => setShowForm(true)}
          >
            <Plus size={18} />
            Create Study Session
          </button>
        </div>

        <div className="planner-hero-decoration">
          <CalendarDays size={76} strokeWidth={1.4} />

          <div className="planner-decoration-sparkle">
            <Sparkles size={22} />
          </div>
        </div>
      </section>

      {/* Schedule heading */}
      <div className="planner-heading-row">
        <div>
          <span className="planner-section-label">
            YOUR SCHEDULE
          </span>

          <h2>Daily Study Plan</h2>

          <p>
            Choose a date to view your planned sessions.
          </p>
        </div>

        <button
          type="button"
          className="planner-refresh-button"
          onClick={fetchSessions}
          disabled={loading}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* Date selector */}
      <section className="planner-date-card">
        <button
          type="button"
          className="planner-date-arrow"
          onClick={() => changeDate(-1)}
          aria-label="Previous day"
        >
          <ChevronLeft size={21} />
        </button>

        <div className="planner-date-content">
          <CalendarDays size={23} />

          <div>
            <strong>{formatDate(selectedDate)}</strong>

            <span>
              {selectedDate === getLocalDate()
                ? "Today's schedule"
                : "Selected day"}
            </span>
          </div>
        </div>

        <button
          type="button"
          className="planner-today-button"
          onClick={goToToday}
        >
          Today
        </button>

        <button
          type="button"
          className="planner-date-arrow"
          onClick={() => changeDate(1)}
          aria-label="Next day"
        >
          <ChevronRight size={21} />
        </button>
      </section>

      {/* Statistics */}
      <section className="planner-stat-grid">
        <article className="planner-stat-card">
          <div className="planner-stat-icon purple">
            <BookOpen size={21} />
          </div>

          <span>PLANNED SESSIONS</span>
          <strong>{selectedSessions.length}</strong>
          <small>For selected day</small>
        </article>

        <article className="planner-stat-card">
          <div className="planner-stat-icon green">
            <CheckCircle2 size={21} />
          </div>

          <span>COMPLETED</span>
          <strong>{completedCount}</strong>
          <small>Sessions finished</small>
        </article>

        <article className="planner-stat-card">
          <div className="planner-stat-icon orange">
            <Target size={21} />
          </div>

          <span>REMAINING</span>
          <strong>{pendingCount}</strong>
          <small>Sessions to complete</small>
        </article>

        <article className="planner-stat-card">
          <div className="planner-stat-icon blue">
            <Clock3 size={21} />
          </div>

          <span>PLANNED TIME</span>
          <strong>{formatDuration(plannedMinutes)}</strong>
          <small>
            Completed: {formatDuration(completedMinutes)}
          </small>
        </article>
      </section>

      {/* Daily progress */}
      <section className="planner-progress-panel">
        <div>
          <span className="planner-section-label">
            DAILY PERFORMANCE
          </span>

          <h2>Your completion progress</h2>

          <p>
            {completedCount} of {selectedSessions.length} sessions
            completed.
          </p>
        </div>

        <strong className="planner-progress-value">
          {completionRate}%
        </strong>

        <div
          className="planner-progress-track"
          role="progressbar"
          aria-valuenow={completionRate}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Daily session completion"
        >
          <div
            className="planner-progress-fill"
            style={{ width: `${completionRate}%` }}
          />
        </div>
      </section>

      {/* Scheduled sessions */}
      <section className="planner-sessions-panel">
        <div className="planner-sessions-heading">
          <div>
            <span className="planner-section-label">
              YOUR LEARNING ACTIVITIES
            </span>

            <h2>Scheduled Sessions</h2>
          </div>

          <span className="planner-session-count">
            {selectedSessions.length} sessions
          </span>
        </div>

        {error && (
          <div className="dashboard-error" role="alert">
            {error}
          </div>
        )}

        {loading ? (
          <div className="planner-empty-state">
            <RefreshCw
              size={25}
              className="spin-icon"
            />

            <p>Loading your study plan...</p>
          </div>
        ) : selectedSessions.length === 0 ? (
          <div className="planner-empty-state">
            <div className="planner-empty-icon">
              <CalendarDays size={30} />
            </div>

            <h3>No sessions planned for this day</h3>

            <p>
              Create a study session and start building
              a consistent learning routine.
            </p>

            <button
              type="button"
              className="planner-primary-button"
              onClick={() => setShowForm(true)}
            >
              <Plus size={17} />
              Add Your First Session
            </button>
          </div>
        ) : (
          <div className="planner-session-list">
            {selectedSessions.map((session) => (
              <article
                className="planner-session-item"
                key={session._id}
              >
                <div className="planner-session-time">
                  <Clock3 size={17} />
                  <strong>{session.reminderTime}</strong>
                </div>

                <div className="planner-session-icon">
                  {session.status === "Completed" ? (
                    <CheckCircle2 size={22} />
                  ) : (
                    <Circle size={22} />
                  )}
                </div>

                <div className="planner-session-details">
                  <h3>{session.subject}</h3>
                  <p>{session.topic}</p>

                  <div className="planner-session-meta">
                    <span>
                      <Clock3 size={14} />
                      {formatDuration(
                        Number(session.duration)
                      )}
                    </span>

                    <span>
                      <Bell size={14} />
                      Reminder: {session.reminderTime}
                    </span>
                  </div>
                </div>

                <span
                  className={`planner-status ${
                    session.status === "Completed"
                      ? "completed"
                      : "pending"
                  }`}
                >
                  {session.status}
                </span>

                <div className="planner-session-actions">
                  <button
                    type="button"
                    onClick={() => setEditingSession(session)}
                    title="Edit session"
                    aria-label={`Edit ${session.subject}`}
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(session._id)}
                    disabled={deletingId === session._id}
                    title="Delete session"
                    aria-label={`Delete ${session.subject}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <div className="planner-footer-note">
        <Sparkles size={18} />

        <span>
          Small, consistent study sessions create lasting progress.
        </span>
      </div>

      {/* Create session modal */}
      {showForm && (
        <SessionForm
          onClose={() => setShowForm(false)}
          onSessionCreated={fetchSessions}
        />
      )}

      {/* Edit session modal */}
      {editingSession && (
        <EditSessionForm
          session={editingSession}
          onClose={() => setEditingSession(null)}
          onSessionUpdated={fetchSessions}
        />
      )}
    </div>
  );
};

export default StudyPlanner;
