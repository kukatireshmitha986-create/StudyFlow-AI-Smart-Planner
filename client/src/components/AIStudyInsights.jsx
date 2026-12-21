
import { useCallback, useEffect, useState } from "react";
import {
  BrainCircuit,
  TrendingUp,
  Target,
  BookOpen,
  Clock3,
  Lightbulb,
  AlertCircle,
  RefreshCw,
  Sparkles,
} from "lucide-react";

import api from "../services/api";

const formatStudyTime = (minutes) => {
  const total = Math.max(0, Math.floor(Number(minutes) || 0));
  return `${Math.floor(total / 60)}h ${total % 60}m`;
};

const getPercentage = (value) => {
  const percentage = Number(value) || 0;
  return Math.min(100, Math.max(0, percentage));
};

const getCount = (value) => Math.max(0, Number(value) || 0);

const AIStudyInsights = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAnalytics = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/ai/analytics");
      const result = response.data?.analytics;

      if (!result?.overview) {
        throw new Error("Study analytics data is unavailable.");
      }

      setAnalytics({
        overview: result.overview,
        subjectAnalytics: Array.isArray(result.subjectAnalytics)
          ? result.subjectAnalytics
          : [],
        improvementAreas: Array.isArray(result.improvementAreas)
          ? result.improvementAreas
          : [],
        recommendations: Array.isArray(result.recommendations)
          ? result.recommendations
          : [],
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to load your study insights."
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
      <section className="sessions-section ai-insights-section">
        <div className="ai-loading">
          <div className="loader"></div>
          <p>Analyzing your study activity...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="sessions-section ai-insights-section">
        <div className="ai-error">
          <AlertCircle size={22} />
          <p>{error}</p>
          <button onClick={fetchAnalytics}>
            <RefreshCw size={15} />
            Try again
          </button>
        </div>
      </section>
    );
  }

  if (!analytics) return null;

  const {
    overview,
    subjectAnalytics,
    improvementAreas,
    recommendations,
  } = analytics;

  return (
    <section className="sessions-section ai-insights-section">
      <div className="ai-heading">
        <div className="ai-title-group">
          <div className="ai-main-icon">
            <BrainCircuit size={25} />
          </div>

          <div>
            <span className="ai-eyebrow">
              INTELLIGENT LEARNING ANALYSIS
            </span>
            <h2>Your AI Study Insights</h2>
            <p>
              Understand your learning patterns and discover where to focus
              next.
            </p>
          </div>
        </div>

        <button
          className="ai-refresh-button"
          onClick={fetchAnalytics}
          title="Refresh insights"
          aria-label="Refresh study insights"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      <div className="ai-overview-grid">
        <article className="ai-overview-card">
          <div className="ai-overview-icon purple">
            <Target size={21} />
          </div>
          <div>
            <span>Completion Rate</span>
            <strong>{getPercentage(overview.completionRate)}%</strong>
          </div>
        </article>

        <article className="ai-overview-card">
          <div className="ai-overview-icon green">
            <TrendingUp size={21} />
          </div>
          <div>
            <span>Completed Sessions</span>
            <strong>{getCount(overview.completedSessions)}</strong>
          </div>
        </article>

        <article className="ai-overview-card">
          <div className="ai-overview-icon orange">
            <BookOpen size={21} />
          </div>
          <div>
            <span>Pending Sessions</span>
            <strong>{getCount(overview.pendingSessions)}</strong>
          </div>
        </article>

        <article className="ai-overview-card">
          <div className="ai-overview-icon blue">
            <Clock3 size={21} />
          </div>
          <div>
            <span>Planned Study Time</span>
            <strong>{formatStudyTime(overview.plannedMinutes)}</strong>
          </div>
        </article>
      </div>

      <div className="ai-content-grid">
        <div className="ai-panel">
          <div className="ai-panel-heading">
            <div>
              <h3>Subject Performance</h3>
              <p>Track your completion progress by subject.</p>
            </div>
            <TrendingUp size={20} />
          </div>

          {subjectAnalytics.length === 0 ? (
            <div className="ai-empty">
              <BookOpen size={25} />
              <p>
                Add study sessions to see subject-wise performance.
              </p>
            </div>
          ) : (
            <div className="ai-subject-list">
              {subjectAnalytics.map((subject, index) => {
                const completionRate = getPercentage(
                  subject.completionRate
                );

                return (
                  <div
                    className="ai-subject-item"
                    key={subject.subject || index}
                  >
                    <div className="ai-subject-info">
                      <strong>{subject.subject || "Other"}</strong>
                      <span>
                        {getCount(subject.completedSessions)}/
                        {getCount(subject.totalSessions)} completed
                      </span>
                    </div>

                    <div
                      className="ai-progress-track"
                      role="progressbar"
                      aria-label={`${subject.subject || "Subject"} completion rate`}
                      aria-valuenow={completionRate}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        className="ai-progress-fill"
                        style={{ width: `${completionRate}%` }}
                      ></div>
                    </div>

                    <div className="ai-subject-footer">
                      <span>
                        {getCount(subject.plannedMinutes)} planned minutes
                      </span>
                      <strong>{completionRate}%</strong>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="ai-panel">
          <div className="ai-panel-heading">
            <div>
              <h3>Areas to Improve</h3>
              <p>Subjects that may need additional attention.</p>
            </div>
            <Target size={20} />
          </div>

          {improvementAreas.length === 0 ? (
            <div className="ai-positive">
              <Sparkles size={25} />
              <h4>You're making progress!</h4>
              <p>
                No subjects currently meet the improvement criteria.
                Keep building your study consistency.
              </p>
            </div>
          ) : (
            <div className="ai-improvement-list">
              {improvementAreas.map((subject, index) => (
                <div
                  className="ai-improvement-item"
                  key={subject.subject || index}
                >
                  <div className="ai-improvement-icon">
                    <Target size={17} />
                  </div>
                  <div>
                    <strong>{subject.subject || "Other"}</strong>
                    <p>
                      {getPercentage(subject.completionRate)}% completion
                      {" · "}
                      {getCount(subject.pendingSessions)} pending sessions
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="ai-recommendations">
        <div className="ai-recommendations-heading">
          <div className="ai-recommendation-icon">
            <Lightbulb size={21} />
          </div>
          <div>
            <h3>Personalized Study Recommendations</h3>
            <p>
              Practical suggestions based on your session activity.
            </p>
          </div>
        </div>

        {recommendations.length === 0 ? (
          <p className="ai-no-recommendations">
            Complete more study sessions to receive recommendations.
          </p>
        ) : (
          <div className="ai-recommendation-list">
            {recommendations.map((recommendation, index) => (
              <article
                className="ai-recommendation-card"
                key={`${recommendation.type || "recommendation"}-${index}`}
              >
                <span className="ai-recommendation-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h4>{recommendation.title || "Study recommendation"}</h4>
                  <p>{recommendation.message || ""}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <p className="ai-disclaimer">
        <BrainCircuit size={14} />
        Insights are generated from your recorded study sessions using
        personalized analytics and recommendation rules.
      </p>
    </section>
  );
};

export default AIStudyInsights;
