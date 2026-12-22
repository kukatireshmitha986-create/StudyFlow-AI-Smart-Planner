
import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  AlertCircle,
  ArrowUpRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Clock3,
  Lightbulb,
  RefreshCw,
  Target,
  TrendingUp,
  Trophy,
} from "lucide-react";
import api from "../services/api";
import "./Analytics.css";

const formatHours = (minutes = 0) => {
  const value = Number(minutes) || 0;
  const hours = Math.floor(value / 60);
  const remaining = value % 60;

  if (hours === 0) return `${remaining} min`;
  if (remaining === 0) return `${hours} hr`;
  return `${hours} hr ${remaining} min`;
};

const getRecommendationIcon = (type) => {
  const icons = {
    getting_started: BookOpen,
    pending_sessions: Clock3,
    consistency: Target,
    positive_progress: Trophy,
    weak_subjects: Brain,
  };

  return icons[type] || Lightbulb;
};

const Analytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAnalytics = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/ai/analytics");
      setAnalytics(response.data?.analytics || null);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to load your analytics."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchAnalytics();
  }, [fetchAnalytics]);

  if (loading) {
    return (
      <div className="analytics-page">
        <div className="analytics-loading">
          <div className="analytics-spinner" />
          <p>Analyzing your study progress...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="analytics-page">
        <div className="analytics-error">
          <AlertCircle size={30} />
          <h2>Unable to load analytics</h2>
          <p>{error}</p>
          <button onClick={fetchAnalytics}>
            <RefreshCw size={16} />
            Try again
          </button>
        </div>
      </div>
    );
  }

  const overview = analytics?.overview || {};
  const subjects = analytics?.subjectAnalytics || [];
  const improvementAreas = analytics?.improvementAreas || [];
  const recommendations = analytics?.recommendations || [];

  const totalSessions = overview.totalSessions || 0;
  const completedSessions = overview.completedSessions || 0;
  const pendingSessions = overview.pendingSessions || 0;
  const completionRate = Number(overview.completionRate) || 0;
  const plannedMinutes = overview.plannedMinutes || 0;
  const completedMinutes = overview.completedPlannedMinutes || 0;

  const stats = [
    {
      label: "Total sessions",
      value: totalSessions,
      detail: "Study sessions created",
      icon: BookOpen,
      color: "purple",
    },
    {
      label: "Completed sessions",
      value: completedSessions,
      detail: "Successfully completed",
      icon: CheckCircle2,
      color: "green",
    },
    {
      label: "Pending sessions",
      value: pendingSessions,
      detail: "Still on your schedule",
      icon: Clock3,
      color: "orange",
    },
    {
      label: "Completion rate",
      value: `${completionRate}%`,
      detail: "Overall session progress",
      icon: TrendingUp,
      color: "blue",
    },
  ];

  return (
    <main className="analytics-page">
      <section className="analytics-hero">
        <div className="analytics-hero-content">
          <span className="analytics-eyebrow">
            <Activity size={14} />
            YOUR LEARNING PERFORMANCE
          </span>

          <h1>Study Analytics</h1>

          <p>
            Understand your study habits, track your progress, and discover
            where to focus next.
          </p>
        </div>

        <div className="analytics-hero-icon">
          <Brain size={54} strokeWidth={1.4} />
          <span className="analytics-orbit orbit-one" />
          <span className="analytics-orbit orbit-two" />
        </div>
      </section>

      <div className="analytics-section-heading">
        <div>
          <span className="analytics-overline">YOUR PERFORMANCE</span>
          <h2>Learning overview</h2>
          <p>A snapshot of your study activity.</p>
        </div>

        <button
          className="analytics-refresh"
          onClick={fetchAnalytics}
          title="Refresh analytics"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      <section className="analytics-stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <article className="analytics-stat-card" key={stat.label}>
              <div className={`analytics-stat-icon ${stat.color}`}>
                <Icon size={21} />
              </div>

              <p>{stat.label}</p>
              <h3>{stat.value}</h3>
              <span>{stat.detail}</span>
            </article>
          );
        })}
      </section>

      <section className="analytics-main-grid">
        <article className="analytics-panel analytics-progress-panel">
          <div className="analytics-panel-heading">
            <div>
              <span className="analytics-overline">COMPLETION</span>
              <h2>Study progress</h2>
            </div>
            <div className="analytics-heading-icon">
              <Target size={20} />
            </div>
          </div>

          <div className="analytics-progress-content">
            <div
              className="analytics-progress-ring"
              style={{
                "--progress": `${Math.min(completionRate, 100)}%`,
              }}
            >
              <div className="analytics-ring-inner">
                <strong>{completionRate}%</strong>
                <span>Completed</span>
              </div>
            </div>

            <div className="analytics-progress-legend">
              <div>
                <span className="legend-dot completed-dot" />
                <span>Completed</span>
                <strong>{completedSessions}</strong>
              </div>

              <div>
                <span className="legend-dot pending-dot" />
                <span>Pending</span>
                <strong>{pendingSessions}</strong>
              </div>

              <div>
                <span className="legend-dot total-dot" />
                <span>Total</span>
                <strong>{totalSessions}</strong>
              </div>
            </div>
          </div>
        </article>

        <article className="analytics-panel analytics-time-panel">
          <div className="analytics-panel-heading">
            <div>
              <span className="analytics-overline">TIME INVESTMENT</span>
              <h2>Study hours</h2>
            </div>
            <div className="analytics-heading-icon">
              <Clock3 size={20} />
            </div>
          </div>

          <div className="analytics-time-summary">
            <div>
              <span>Total planned time</span>
              <h3>{formatHours(plannedMinutes)}</h3>
            </div>

            <div className="analytics-time-icon">
              <TrendingUp size={24} />
            </div>
          </div>

          <div className="analytics-time-bar">
            <div
              style={{
                width: `${
                  plannedMinutes > 0
                    ? Math.min((completedMinutes / plannedMinutes) * 100, 100)
                    : 0
                }%`,
              }}
            />
          </div>

          <div className="analytics-time-details">
            <div>
              <span>Completed study time</span>
              <strong>{formatHours(completedMinutes)}</strong>
            </div>

            <div>
              <span>Remaining planned time</span>
              <strong>
                {formatHours(Math.max(plannedMinutes - completedMinutes, 0))}
              </strong>
            </div>
          </div>
        </article>
      </section>

      <section className="analytics-panel analytics-subject-panel">
        <div className="analytics-panel-heading">
          <div>
            <span className="analytics-overline">SUBJECT PERFORMANCE</span>
            <h2>Progress by subject</h2>
            <p>See how consistently you complete each subject.</p>
          </div>

          <div className="analytics-heading-icon">
            <BookOpen size={20} />
          </div>
        </div>

        {subjects.length === 0 ? (
          <div className="analytics-empty">
            <BookOpen size={30} />
            <h3>No subject data yet</h3>
            <p>Create study sessions to see your subject-wise performance.</p>
          </div>
        ) : (
          <div className="analytics-subject-list">
            {subjects
              .slice()
              .sort((a, b) => b.completionRate - a.completionRate)
              .map((subject, index) => (
                <div className="analytics-subject-row" key={subject.subject}>
                  <div className="analytics-subject-info">
                    <div className="analytics-subject-number">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div>
                      <h3>{subject.subject}</h3>
                      <span>
                        {subject.completedSessions} of {subject.totalSessions}{" "}
                        sessions completed
                      </span>
                    </div>
                  </div>

                  <div className="analytics-subject-progress">
                    <div className="analytics-subject-track">
                      <div
                        style={{
                          width: `${Math.min(
                            Number(subject.completionRate) || 0,
                            100
                          )}%`,
                        }}
                      />
                    </div>

                    <strong>{subject.completionRate}%</strong>
                  </div>

                  <span className="analytics-subject-time">
                    {formatHours(subject.plannedMinutes)}
                  </span>
                </div>
              ))}
          </div>
        )}
      </section>

      <section className="analytics-bottom-grid">
        <article className="analytics-panel analytics-improvement-panel">
          <div className="analytics-panel-heading">
            <div>
              <span className="analytics-overline">AREAS TO IMPROVE</span>
              <h2>Focus opportunities</h2>
            </div>

            <div className="analytics-heading-icon warning-icon">
              <Target size={20} />
            </div>
          </div>

          {improvementAreas.length === 0 ? (
            <div className="analytics-empty compact-empty">
              <CheckCircle2 size={28} />
              <h3>You're making progress!</h3>
              <p>
                No subjects currently need additional attention based on your
                session completion data.
              </p>
            </div>
          ) : (
            <div className="analytics-improvement-list">
              {improvementAreas.map((subject) => (
                <div
                  className="analytics-improvement-item"
                  key={subject.subject}
                >
                  <div>
                    <strong>{subject.subject}</strong>
                    <span>
                      {subject.pendingSessions} pending session
                      {subject.pendingSessions === 1 ? "" : "s"}
                    </span>
                  </div>

                  <span className="analytics-improvement-rate">
                    {subject.completionRate}%
                  </span>
                </div>
              ))}
            </div>
          )}
        </article>

        <article className="analytics-panel analytics-recommendations-panel">
          <div className="analytics-panel-heading">
            <div>
              <span className="analytics-overline">PERSONALIZED INSIGHTS</span>
              <h2>Recommended next steps</h2>
            </div>

            <div className="analytics-heading-icon">
              <Lightbulb size={20} />
            </div>
          </div>

          {recommendations.length === 0 ? (
            <div className="analytics-empty compact-empty">
              <Lightbulb size={28} />
              <h3>Your insights will appear here</h3>
              <p>Keep updating your study sessions to receive suggestions.</p>
            </div>
          ) : (
            <div className="analytics-recommendation-list">
              {recommendations.map((recommendation, index) => {
                const Icon = getRecommendationIcon(recommendation.type);

                return (
                  <div
                    className="analytics-recommendation"
                    key={`${recommendation.type}-${index}`}
                  >
                    <div className="analytics-recommendation-icon">
                      <Icon size={19} />
                    </div>

                    <div>
                      <h3>{recommendation.title}</h3>
                      <p>{recommendation.message}</p>
                    </div>

                    <ArrowUpRight
                      className="analytics-recommendation-arrow"
                      size={17}
                    />
                  </div>
                );
              })}
            </div>
          )}
        </article>
      </section>

      <footer className="analytics-footer">
        <div>
          <Brain size={18} />
          <span>StudyFlow AI · Your learning journey, understood.</span>
        </div>

        <span>
          Insights are calculated from your recorded study sessions.
        </span>
      </footer>
    </main>
  );
};

export default Analytics;
