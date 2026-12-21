
import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from "react";
import {
  FileBarChart,
  TrendingUp,
  Clock,
  BookOpen,
  Target,
  Download,
  RefreshCw,
  CalendarDays,
  CheckCircle2,
  AlertCircle,
  Award,
  BarChart3,
} from "lucide-react";
import api from "../services/api";
import "./Reports.css";

const COLORS = ["#7651d5", "#e9a23b", "#2ca875", "#4b91dc", "#e36d87"];

const Charts = lazy(() => import("../components/ReportsCharts"));

const formatDuration = (minutes) => {
  const safeMinutes = Math.max(0, Math.floor(Number(minutes) || 0));
  const hours = Math.floor(safeMinutes / 60);
  const remaining = safeMinutes % 60;

  if (hours === 0) return `${remaining} min`;
  if (remaining === 0) return `${hours} hr`;
  return `${hours} hr ${remaining} min`;
};

const Reports = () => {
  const [sessions, setSessions] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [period, setPeriod] = useState("30");

  const fetchReports = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [sessionResponse, analyticsResponse] = await Promise.all([
        api.get("/sessions"),
        api.get("/ai/analytics"),
      ]);

      setSessions(
        Array.isArray(sessionResponse.data?.sessions)
          ? sessionResponse.data.sessions
          : []
      );

      setAnalytics(analyticsResponse.data?.analytics || null);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          requestError.message ||
          "Unable to generate your study report. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchReports();
  }, [fetchReports]);

  const filteredSessions = useMemo(() => {
    const days = Number(period);
    const startDate = new Date();

    startDate.setHours(0, 0, 0, 0);
    startDate.setDate(startDate.getDate() - days + 1);

    return sessions.filter((session) => {
      const date = new Date(session.studyDate);
      return !Number.isNaN(date.getTime()) && date >= startDate;
    });
  }, [sessions, period]);

  const reportStats = useMemo(() => {
    const completed = filteredSessions.filter(
      (session) => session.status === "Completed"
    );

    const pending = filteredSessions.filter(
      (session) => session.status !== "Completed"
    );

    const plannedMinutes = filteredSessions.reduce(
      (total, session) => total + Math.max(0, Number(session.duration) || 0),
      0
    );

    const completedMinutes = completed.reduce(
      (total, session) => total + Math.max(0, Number(session.duration) || 0),
      0
    );

    const completionRate = filteredSessions.length
      ? Math.round((completed.length / filteredSessions.length) * 100)
      : 0;

    return {
      total: filteredSessions.length,
      completed: completed.length,
      pending: pending.length,
      plannedMinutes,
      completedMinutes,
      completionRate,
    };
  }, [filteredSessions]);

  const subjectData = useMemo(() => {
    const subjects = {};

    filteredSessions.forEach((session) => {
      const name = session.subject || "Other";

      if (!subjects[name]) {
        subjects[name] = {
          subject: name,
          sessions: 0,
          completed: 0,
          minutes: 0,
        };
      }

      subjects[name].sessions += 1;
      subjects[name].minutes += Math.max(0, Number(session.duration) || 0);

      if (session.status === "Completed") {
        subjects[name].completed += 1;
      }
    });

    return Object.values(subjects).sort(
      (a, b) => b.minutes - a.minutes
    );
  }, [filteredSessions]);

  const dailyData = useMemo(() => {
    const days = [];

    for (let offset = 6; offset >= 0; offset -= 1) {
      const date = new Date();
      date.setHours(0, 0, 0, 0);
      date.setDate(date.getDate() - offset);

      const key = [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0"),
      ].join("-");

      const daySessions = filteredSessions.filter((session) => {
        const sessionDate = new Date(session.studyDate);

        if (Number.isNaN(sessionDate.getTime())) return false;

        const sessionKey = [
          sessionDate.getFullYear(),
          String(sessionDate.getMonth() + 1).padStart(2, "0"),
          String(sessionDate.getDate()).padStart(2, "0"),
        ].join("-");

        return sessionKey === key;
      });

      const minutes = daySessions
        .filter((session) => session.status === "Completed")
        .reduce(
          (total, session) =>
            total + Math.max(0, Number(session.duration) || 0),
          0
        );

      days.push({
        day: date.toLocaleDateString("en-IN", { weekday: "short" }),
        minutes,
        sessions: daySessions.length,
      });
    }

    return days;
  }, [filteredSessions]);

  const statusData = useMemo(
    () =>
      [
        { name: "Completed", value: reportStats.completed },
        { name: "Pending", value: reportStats.pending },
      ].filter((item) => item.value > 0),
    [reportStats.completed, reportStats.pending]
  );

  const exportCSV = () => {
    const headers = [
      "Subject",
      "Topic",
      "Study Date",
      "Duration (Minutes)",
      "Reminder Time",
      "Status",
    ];

    const rows = filteredSessions.map((session) => [
      session.subject,
      session.topic,
      session.studyDate
        ? new Date(session.studyDate).toLocaleDateString("en-IN")
        : "",
      session.duration,
      session.reminderTime,
      session.status,
    ]);

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csvContent = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\r\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `studyflow-report-${period}-days.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="reports-page">
        <div className="reports-loading">
          <div className="reports-spinner" />
          <span>Preparing your study report...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="reports-page">
        <div className="reports-error">
          <AlertCircle size={28} />
          <h3>Unable to load reports</h3>
          <p>{error}</p>
          <button onClick={fetchReports}>
            <RefreshCw size={15} />
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="reports-page">
      <section className="reports-hero">
        <div className="reports-hero-content">
          <span className="reports-eyebrow">
            <FileBarChart size={15} />
            YOUR LEARNING INSIGHTS
          </span>
          <h1>Understand your progress. Improve your results.</h1>
          <p>
            Explore your study activity, completed sessions, subject
            distribution, and learning consistency using your saved study data.
          </p>
        </div>

        <div className="reports-hero-icon">
          <BarChart3 size={58} strokeWidth={1.5} />
        </div>
      </section>

      <div className="reports-toolbar">
        <div className="reports-period-selector">
          <CalendarDays size={17} />
          <label htmlFor="report-period">Report period</label>
          <select
            id="report-period"
            value={period}
            onChange={(event) => setPeriod(event.target.value)}
          >
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
            <option value="365">Last 12 months</option>
          </select>
        </div>

        <div className="reports-toolbar-actions">
          <button className="reports-refresh-button" onClick={fetchReports}>
            <RefreshCw size={15} />
            Refresh
          </button>
          <button className="reports-export-button" onClick={exportCSV}>
            <Download size={15} />
            Export CSV
          </button>
        </div>
      </div>

      <section className="reports-stats-grid">
        <div className="report-stat-card">
          <div className="report-stat-icon purple">
            <BookOpen size={21} />
          </div>
          <span>Total sessions</span>
          <strong>{reportStats.total}</strong>
          <small>In selected period</small>
        </div>

        <div className="report-stat-card">
          <div className="report-stat-icon green">
            <CheckCircle2 size={21} />
          </div>
          <span>Completed sessions</span>
          <strong>{reportStats.completed}</strong>
          <small>{reportStats.completionRate}% completion rate</small>
        </div>

        <div className="report-stat-card">
          <div className="report-stat-icon orange">
            <Clock size={21} />
          </div>
          <span>Completed study time</span>
          <strong>{formatDuration(reportStats.completedMinutes)}</strong>
          <small>Based on completed session durations</small>
        </div>

        <div className="report-stat-card">
          <div className="report-stat-icon blue">
            <Target size={21} />
          </div>
          <span>Pending sessions</span>
          <strong>{reportStats.pending}</strong>
          <small>{formatDuration(reportStats.plannedMinutes)} planned total</small>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="reports-loading">
            <div className="reports-spinner" />
            <span>Loading report charts...</span>
          </div>
        }
      >
        <Charts dailyData={dailyData} statusData={statusData} reportStats={reportStats} />
      </Suspense>

      <section className="reports-subject-section">
        <div className="reports-section-heading">
          <div>
            <h2>Subject-wise performance</h2>
            <p>Compare your study time and completed sessions by subject.</p>
          </div>
        </div>

        {subjectData.length === 0 ? (
          <div className="reports-empty">
            <BookOpen size={30} />
            <h3>No subject data available</h3>
            <p>Create study sessions to see your subject-wise report.</p>
          </div>
        ) : (
          <div className="reports-subject-table-wrapper">
            <table className="reports-subject-table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Total sessions</th>
                  <th>Completed</th>
                  <th>Study time</th>
                  <th>Completion</th>
                </tr>
              </thead>
              <tbody>
                {subjectData.map((subject, index) => {
                  const rate = subject.sessions
                    ? Math.round((subject.completed / subject.sessions) * 100)
                    : 0;

                  return (
                    <tr key={subject.subject}>
                      <td>
                        <span className="reports-subject-name">
                          <i
                            style={{
                              background: COLORS[index % COLORS.length],
                            }}
                          />
                          {subject.subject}
                        </span>
                      </td>
                      <td>{subject.sessions}</td>
                      <td>{subject.completed}</td>
                      <td>{formatDuration(subject.minutes)}</td>
                      <td>
                        <div className="reports-table-progress">
                          <div className="reports-table-progress-track">
                            <div
                              className="reports-table-progress-fill"
                              style={{ width: `${rate}%` }}
                            />
                          </div>
                          <strong>{rate}%</strong>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {analytics?.recommendations?.length > 0 && (
        <section className="reports-insights-section">
          <div className="reports-section-heading">
            <div>
              <h2>Study improvement insights</h2>
              <p>
                Recommendations generated from your recorded study activity.
              </p>
            </div>
            <Award size={23} />
          </div>

          <div className="reports-insights-grid">
            {analytics.recommendations.map((recommendation, index) => (
              <article
                className="reports-insight-card"
                key={`${recommendation.type || "insight"}-${index}`}
              >
                <div className="reports-insight-number">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div>
                  <span>{recommendation.type || "Study insight"}</span>
                  <h3>{recommendation.title || "Study recommendation"}</h3>
                  <p>{recommendation.message || ""}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <div className="reports-disclaimer">
        <TrendingUp size={18} />
        <span>
          Reports are calculated from your saved study sessions. Study time
          represents planned duration for completed sessions, not independently
          measured focus time.
        </span>
      </div>
    </div>
  );
};

export default Reports;
