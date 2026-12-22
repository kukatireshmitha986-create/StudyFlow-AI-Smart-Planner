import { useEffect, useState } from "react";
import {
  BookOpen,
  CalendarDays,
  Clock3,
  CheckCircle2,
  RefreshCw,
  GraduationCap,
  Plus,
  Pencil,
  Trash2,
  Bell,
  Sparkles,
  Target,
  TrendingUp,
  CalendarCheck,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import SessionForm from "../components/SessionForm";
import EditSessionForm from "../components/EditSessionForm";
import AIStudyInsights from "../components/AIStudyInsights";

const getToday = () => {
  const today = new Date();

  return [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");
};

const getSessionDate = (date) => {
  if (!date) return "";
  return String(date).slice(0, 10);
};

const getReminderStatus = (session) => {
  if (session.status === "Completed") return "Completed";

  const today = getToday();
  const sessionDate = getSessionDate(session.studyDate);

  if (sessionDate < today) return "Overdue";
  if (sessionDate > today) return "Pending";

  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  const [hours, minutes] = (session.reminderTime || "23:59")
    .split(":")
    .map(Number);

  return currentMinutes >= hours * 60 + minutes
    ? "Due Now"
    : "Pending";
};

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const formatMinutes = (minutes) =>
  `${Math.floor(minutes / 60)}h ${minutes % 60}m`;

const Dashboard = () => {
  const { user } = useAuth();

  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingSession, setEditingSession] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const fetchSessions = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/sessions");
      setSessions(response.data.sessions || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load study sessions."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Fetching remote data is an effect; state updates occur after the request resolves.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchSessions();
  }, []);

  const today = getToday();

  const todaySessions = sessions.filter(
    (session) => getSessionDate(session.studyDate) === today
  );

  const todayCompleted = todaySessions.filter(
    (session) => session.status === "Completed"
  );

  const todayPending = todaySessions.filter(
    (session) => session.status === "Pending"
  );

  const todayCompletedMinutes = todayCompleted.reduce(
    (total, session) => total + Number(session.duration || 0),
    0
  );

  const completedSessions = sessions.filter(
    (session) => session.status === "Completed"
  );

  const pendingSessions = sessions.filter(
    (session) => session.status === "Pending"
  );

  const completionRate =
    sessions.length > 0
      ? Math.round(
          (completedSessions.length / sessions.length) * 100
        )
      : 0;

  const upcomingSessions = [...sessions]
    .filter(
      (session) =>
        session.status === "Pending" &&
        getSessionDate(session.studyDate) >= today
    )
    .sort(
      (a, b) =>
        new Date(a.studyDate) - new Date(b.studyDate)
    )
    .slice(0, 4);

  const handleDelete = async (sessionId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this study session?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(sessionId);
      setError("");

      await api.delete(`/sessions/${sessionId}`);

      setSessions((previous) =>
        previous.filter((session) => session._id !== sessionId)
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete study session."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const getStatusClass = (status) => {
    if (status === "Completed") return "completed";
    if (status === "Overdue") return "overdue";
    if (status === "Due Now") return "due-now";
    return "pending";
  };

  const displayName = user?.name || "Learner";

  return (
    <div className="dashboard-page redesigned-dashboard">
      <main className="dashboard-main redesigned-main">

        {/* Welcome banner */}
        <section className="modern-welcome">
          <div className="welcome-content">
            <div className="welcome-label">
              <Sparkles size={14} />
              YOUR PERSONAL LEARNING SPACE
            </div>

            <h1>
              Welcome back, {displayName}!
            </h1>

            <p>
              Every focused session brings you closer to your goals.
              Let's make today productive.
            </p>

            <div className="welcome-date">
              <CalendarDays size={15} />
              {formatDate(new Date())}
            </div>
          </div>

          <div className="welcome-illustration">
            <GraduationCap size={64} strokeWidth={1.5} />
            <div className="illustration-sparkle">
              <Sparkles size={19} />
            </div>
          </div>
        </section>

        {/* Page heading */}
        <div className="dashboard-section-intro">
          <div>
            <span className="section-kicker">YOUR OVERVIEW</span>
            <h2>Today's Progress</h2>
            <p>A snapshot of your learning activity.</p>
          </div>

          <button
            className="modern-refresh-button"
            onClick={fetchSessions}
            disabled={loading}
          >
            <RefreshCw
              size={16}
              className={loading ? "spin-icon" : ""}
            />
            Refresh
          </button>
        </div>

        {/* Statistics */}
        <section className="modern-stats-grid">
          <article className="modern-stat-card">
            <div className="modern-stat-top">
              <div className="modern-stat-icon purple">
                <BookOpen size={21} />
              </div>
              <span className="stat-caption">TODAY</span>
            </div>

            <h3>{todaySessions.length}</h3>
            <p>Study Sessions</p>
            <span className="stat-description">
              Planned for today
            </span>
          </article>

          <article className="modern-stat-card">
            <div className="modern-stat-top">
              <div className="modern-stat-icon green">
                <CheckCircle2 size={21} />
              </div>
              <span className="stat-caption">DONE</span>
            </div>

            <h3>{todayCompleted.length}</h3>
            <p>Completed Today</p>
            <span className="stat-description">
              Sessions completed
            </span>
          </article>

          <article className="modern-stat-card">
            <div className="modern-stat-top">
              <div className="modern-stat-icon orange">
                <Target size={21} />
              </div>
              <span className="stat-caption">TO DO</span>
            </div>

            <h3>{todayPending.length}</h3>
            <p>Pending Today</p>
            <span className="stat-description">
              Still on your schedule
            </span>
          </article>

          <article className="modern-stat-card">
            <div className="modern-stat-top">
              <div className="modern-stat-icon blue">
                <Clock3 size={21} />
              </div>
              <span className="stat-caption">FOCUS TIME</span>
            </div>

            <h3>{formatMinutes(todayCompletedMinutes)}</h3>
            <p>Study Time</p>
            <span className="stat-description">
              Completed today
            </span>
          </article>
        </section>

        {/* Main two-column section */}
        <div className="dashboard-content-grid">

          {/* Today's sessions */}
          <section className="modern-panel today-panel">
            <div className="modern-panel-heading">
              <div>
                <span className="section-kicker">
                  DAILY SCHEDULE
                </span>
                <h2>Today's Study Sessions</h2>
                <p>Your learning plan for today.</p>
              </div>

              <div className="panel-icon purple">
                <CalendarCheck size={21} />
              </div>
            </div>

            {loading ? (
              <div className="modern-empty-state">
                <div className="loader"></div>
                <p>Loading your schedule...</p>
              </div>
            ) : todaySessions.length === 0 ? (
              <div className="modern-empty-state">
                <div className="empty-state-icon">
                  <CalendarDays size={27} />
                </div>
                <h3>A fresh day awaits!</h3>
                <p>
                  You don't have any sessions planned for today.
                  Add one and get started.
                </p>
                <button
                  className="empty-add-button"
                  onClick={() => setShowForm(true)}
                >
                  <Plus size={16} />
                  Plan a session
                </button>
              </div>
            ) : (
              <div className="modern-session-list">
                {todaySessions.map((session) => {
                  const status = getReminderStatus(session);

                  return (
                    <article
                      className="modern-session-item"
                      key={session._id}
                    >
                      <div className="modern-session-icon">
                        <BookOpen size={19} />
                      </div>

                      <div className="modern-session-info">
                        <h3>{session.subject}</h3>
                        <p>{session.topic}</p>

                        <div className="modern-session-meta">
                          <span>
                            <Clock3 size={13} />
                            {session.duration} min
                          </span>
                          <span>
                            <Bell size={13} />
                            {session.reminderTime}
                          </span>
                        </div>
                      </div>

                      <span
                        className={`session-status ${getStatusClass(status)}`}
                      >
                        {status}
                      </span>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {/* Learning overview */}
          <section className="modern-panel learning-overview-panel">
            <div className="modern-panel-heading">
              <div>
                <span className="section-kicker">
                  YOUR JOURNEY
                </span>
                <h2>Learning Overview</h2>
                <p>Your progress across all sessions.</p>
              </div>

              <div className="panel-icon blue">
                <TrendingUp size={21} />
              </div>
            </div>

            <div className="completion-circle-wrapper">
              <div
                className="completion-circle"
                style={{
                  "--progress": `${completionRate}%`,
                }}
              >
                <div className="completion-circle-inner">
                  <strong>{completionRate}%</strong>
                  <span>Completed</span>
                </div>
              </div>
            </div>

            <div className="overview-divider"></div>

            <div className="overview-metric">
              <span>
                <span className="metric-dot purple-dot"></span>
                Total sessions
              </span>
              <strong>{sessions.length}</strong>
            </div>

            <div className="overview-metric">
              <span>
                <span className="metric-dot green-dot"></span>
                Completed
              </span>
              <strong>{completedSessions.length}</strong>
            </div>

            <div className="overview-metric">
              <span>
                <span className="metric-dot orange-dot"></span>
                Pending
              </span>
              <strong>{pendingSessions.length}</strong>
            </div>
          </section>
        </div>

        {/* Upcoming sessions */}
        <section className="modern-panel upcoming-panel">
          <div className="modern-panel-heading">
            <div>
              <span className="section-kicker">
                STAY PREPARED
              </span>
              <h2>Upcoming Sessions</h2>
              <p>Your next planned learning activities.</p>
            </div>

            <button
              className="modern-add-button"
              onClick={() => setShowForm(true)}
            >
              <Plus size={17} />
              Add Session
            </button>
          </div>

          {loading ? (
            <div className="modern-empty-state">
              <div className="loader"></div>
              <p>Loading sessions...</p>
            </div>
          ) : upcomingSessions.length === 0 ? (
            <div className="compact-empty-state">
              <CalendarDays size={22} />
              <span>No upcoming pending sessions.</span>
            </div>
          ) : (
            <div className="modern-upcoming-grid">
              {upcomingSessions.map((session) => (
                <article
                  className="upcoming-session-card"
                  key={session._id}
                >
                  <div className="upcoming-card-top">
                    <div className="modern-session-icon">
                      <BookOpen size={18} />
                    </div>
                    <span className="upcoming-tag">PLANNED</span>
                  </div>

                  <h3>{session.subject}</h3>
                  <p>{session.topic}</p>

                  <div className="upcoming-card-footer">
                    <span>
                      <CalendarDays size={13} />
                      {formatDate(session.studyDate)}
                    </span>
                    <span>
                      <Clock3 size={13} />
                      {session.duration} min
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* All sessions */}
        <section className="modern-panel all-sessions-panel">
          <div className="modern-panel-heading">
            <div>
              <span className="section-kicker">
                YOUR STUDY LIBRARY
              </span>
              <h2>All Study Sessions</h2>
              <p>
                Manage and track all your planned learning activities.
              </p>
            </div>

            <button
              className="modern-add-button"
              onClick={() => setShowForm(true)}
            >
              <Plus size={17} />
              Add Session
            </button>
          </div>

          {error && (
            <div className="dashboard-error">{error}</div>
          )}

          {loading ? (
            <div className="modern-empty-state">
              <div className="loader"></div>
              <p>Loading your sessions...</p>
            </div>
          ) : sessions.length === 0 ? (
            <div className="modern-empty-state">
              <div className="empty-state-icon">
                <BookOpen size={27} />
              </div>
              <h3>Your learning journey starts here</h3>
              <p>
                Create your first study session to begin tracking
                your progress.
              </p>
              <button
                className="empty-add-button"
                onClick={() => setShowForm(true)}
              >
                <Plus size={16} />
                Create first session
              </button>
            </div>
          ) : (
            <div className="modern-all-session-list">
              {sessions.map((session) => {
                const status = getReminderStatus(session);

                return (
                  <article
                    className="modern-all-session-item"
                    key={session._id}
                  >
                    <div className="modern-session-icon">
                      <BookOpen size={19} />
                    </div>

                    <div className="modern-session-info">
                      <h3>{session.subject}</h3>
                      <p>{session.topic}</p>

                      <div className="modern-session-meta">
                        <span>
                          <CalendarDays size={13} />
                          {formatDate(session.studyDate)}
                        </span>
                        <span>
                          <Clock3 size={13} />
                          {session.duration} min
                        </span>
                        <span>
                          <Bell size={13} />
                          {session.reminderTime}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`session-status ${getStatusClass(status)}`}
                    >
                      {status}
                    </span>

                    <div className="modern-action-buttons">
                      <button
                        className="modern-edit-button"
                        onClick={() => setEditingSession(session)}
                        aria-label={`Edit ${session.subject}`}
                        title="Edit session"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        className="modern-delete-button"
                        onClick={() => handleDelete(session._id)}
                        disabled={deletingId === session._id}
                        aria-label={`Delete ${session.subject}`}
                        title="Delete session"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* AI insights */}
        <div className="modern-ai-wrapper">
          <AIStudyInsights />
        </div>

        <footer className="modern-dashboard-footer">
          <div className="footer-brand">
            <GraduationCap size={18} />
            <strong>StudyFlow AI</strong>
          </div>
          <span>Plan smarter. Learn better. Grow consistently.</span>
        </footer>
      </main>

      {showForm && (
        <SessionForm
          onClose={() => setShowForm(false)}
          onSessionCreated={fetchSessions}
        />
      )}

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

export default Dashboard;