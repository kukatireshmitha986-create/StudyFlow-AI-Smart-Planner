
import { useEffect, useMemo, useState } from "react";
import {
  Trophy,
  Target,
  Flame,
  BookOpen,
  Clock3,
  Star,
  Award,
  Lock,
  CheckCircle2,
  TrendingUp,
  RefreshCw,
  Medal,
  Zap,
} from "lucide-react";
import api from "../services/api";
import "./Achievements.css";

const achievementsList = [
  {
    id: "first-session",
    title: "First Step",
    description: "Complete your first study session.",
    category: "Getting Started",
    icon: BookOpen,
    target: 1,
    metric: "completedSessions",
    points: 10,
  },
  {
    id: "five-sessions",
    title: "Getting Consistent",
    description: "Complete 5 study sessions.",
    category: "Consistency",
    icon: Target,
    target: 5,
    metric: "completedSessions",
    points: 25,
  },
  {
    id: "ten-sessions",
    title: "Dedicated Learner",
    description: "Complete 10 study sessions.",
    category: "Consistency",
    icon: Flame,
    target: 10,
    metric: "completedSessions",
    points: 50,
  },
  {
    id: "twenty-five-sessions",
    title: "Learning Machine",
    description: "Complete 25 study sessions.",
    category: "Consistency",
    icon: Zap,
    target: 25,
    metric: "completedSessions",
    points: 100,
  },
  {
    id: "five-hours",
    title: "Time Investor",
    description: "Complete 5 hours of planned study time.",
    category: "Study Time",
    icon: Clock3,
    target: 300,
    metric: "completedMinutes",
    points: 40,
  },
  {
    id: "ten-hours",
    title: "Deep Work",
    description: "Complete 10 hours of planned study time.",
    category: "Study Time",
    icon: TrendingUp,
    target: 600,
    metric: "completedMinutes",
    points: 80,
  },
  {
    id: "perfect-progress",
    title: "Goal Getter",
    description: "Reach a 90% session completion rate.",
    category: "Performance",
    icon: Star,
    target: 90,
    metric: "completionRate",
    points: 60,
  },
  {
    id: "five-subjects",
    title: "Curious Mind",
    description: "Study at least 5 different subjects.",
    category: "Exploration",
    icon: Medal,
    target: 5,
    metric: "uniqueSubjects",
    points: 50,
  },
];

const categories = [
  "All",
  "Getting Started",
  "Consistency",
  "Study Time",
  "Performance",
  "Exploration",
];

const Achievements = () => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const fetchSessions = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/sessions");
      const data = response.data;

      setSessions(
        Array.isArray(data.sessions)
          ? data.sessions
          : Array.isArray(data)
            ? data
            : []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to load achievement data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchSessions();
  }, []);

  const stats = useMemo(() => {
    const completed = sessions.filter(
      (session) => session.status === "Completed"
    );

    const completedMinutes = completed.reduce(
      (total, session) => total + Number(session.duration || 0),
      0
    );

    const uniqueSubjects = new Set(
      completed
        .map((session) => session.subject?.trim().toLowerCase())
        .filter(Boolean)
    ).size;

    const completionRate =
      sessions.length > 0
        ? Math.round((completed.length / sessions.length) * 100)
        : 0;

    return {
      totalSessions: sessions.length,
      completedSessions: completed.length,
      completedMinutes,
      uniqueSubjects,
      completionRate,
    };
  }, [sessions]);

  const unlocked = useMemo(
    () =>
      achievementsList.filter(
        (achievement) => stats[achievement.metric] >= achievement.target
      ),
    [stats]
  );

  // Persist newly earned achievements without updating React state in an effect.
  useEffect(() => {
    if (loading || error) return;

    try {
      const stored = JSON.parse(
        localStorage.getItem("studyflow_unlocked_achievements") || "[]"
      );

      const previous = Array.isArray(stored) ? stored : [];
      const newUnlockedIds = unlocked.map((item) => item.id);

      const updated = [
        ...new Set([...previous, ...newUnlockedIds]),
      ];

      localStorage.setItem(
        "studyflow_unlocked_achievements",
        JSON.stringify(updated)
      );
    } catch (storageError) {
      console.error("Unable to save achievements:", storageError);
    }
  }, [loading, error, unlocked]);

  const filteredAchievements = achievementsList.filter(
    (achievement) =>
      selectedCategory === "All" ||
      achievement.category === selectedCategory
  );

  const earnedPoints = unlocked.reduce(
    (total, item) => total + item.points,
    0
  );

  const overallProgress = Math.round(
    (unlocked.length / achievementsList.length) * 100
  );

  const getProgress = (achievement) => {
    const current = Number(stats[achievement.metric] || 0);

    return {
      current,
      percentage: Math.min(
        100,
        Math.round((current / achievement.target) * 100)
      ),
    };
  };

  const formatMinutes = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (hours === 0) return `${remainingMinutes} min`;
    if (remainingMinutes === 0) return `${hours} hr`;

    return `${hours} hr ${remainingMinutes} min`;
  };

  return (
    <div className="achievements-page">
      <section className="achievements-hero">
        <div className="achievements-hero-content">
          <span className="achievements-eyebrow">
            <Trophy size={15} />
            YOUR LEARNING MILESTONES
          </span>

          <h1>Achievements</h1>

          <p>
            Every completed session is progress. Celebrate your consistency,
            recognize your growth, and unlock new learning milestones.
          </p>

          <div className="achievements-hero-stats">
            <div>
              <strong>{unlocked.length}</strong>
              <span>Unlocked</span>
            </div>
            <div>
              <strong>{earnedPoints}</strong>
              <span>Points earned</span>
            </div>
            <div>
              <strong>{achievementsList.length - unlocked.length}</strong>
              <span>Remaining</span>
            </div>
          </div>
        </div>

        <div className="achievements-hero-art">
          <div className="achievement-trophy-circle">
            <Trophy size={76} strokeWidth={1.5} />
          </div>
          <span className="achievement-spark spark-one">
            <Star size={19} />
          </span>
          <span className="achievement-spark spark-two">
            <Zap size={18} />
          </span>
          <span className="achievement-spark spark-three">
            <Medal size={22} />
          </span>
        </div>
      </section>

      <section className="achievements-overview">
        <div className="achievements-overview-heading">
          <div>
            <span className="achievements-section-eyebrow">
              YOUR PERFORMANCE
            </span>
            <h2>Achievement Progress</h2>
          </div>
          <span className="achievement-progress-percent">
            {overallProgress}% complete
          </span>
        </div>

        <div className="achievement-overall-track">
          <div
            className="achievement-overall-fill"
            style={{ width: `${overallProgress}%` }}
          />
        </div>

        <div className="achievement-metric-grid">
          <div className="achievement-metric">
            <div className="achievement-metric-icon purple">
              <BookOpen size={19} />
            </div>
            <div>
              <span>Completed sessions</span>
              <strong>{stats.completedSessions}</strong>
            </div>
          </div>

          <div className="achievement-metric">
            <div className="achievement-metric-icon orange">
              <Clock3 size={19} />
            </div>
            <div>
              <span>Study time</span>
              <strong>{formatMinutes(stats.completedMinutes)}</strong>
            </div>
          </div>

          <div className="achievement-metric">
            <div className="achievement-metric-icon green">
              <Target size={19} />
            </div>
            <div>
              <span>Completion rate</span>
              <strong>{stats.completionRate}%</strong>
            </div>
          </div>

          <div className="achievement-metric">
            <div className="achievement-metric-icon blue">
              <Star size={19} />
            </div>
            <div>
              <span>Subjects explored</span>
              <strong>{stats.uniqueSubjects}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="achievement-collection">
        <div className="achievement-collection-heading">
          <div>
            <span className="achievements-section-eyebrow">
              BADGE COLLECTION
            </span>
            <h2>Milestones to Unlock</h2>
            <p>
              Achievements are calculated from your completed study sessions.
            </p>
          </div>

          <button
            className="achievement-refresh-button"
            onClick={fetchSessions}
            disabled={loading}
          >
            <RefreshCw size={15} />
            Refresh
          </button>
        </div>

        <div className="achievement-category-tabs">
          {categories.map((category) => (
            <button
              key={category}
              className={selectedCategory === category ? "active" : ""}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="achievement-loading">
            <RefreshCw size={25} />
            <p>Loading your achievements...</p>
          </div>
        ) : error ? (
          <div className="achievement-error">
            <p>{error}</p>
            <button onClick={fetchSessions}>Try again</button>
          </div>
        ) : (
          <div className="achievement-grid">
            {filteredAchievements.map((achievement) => {
              const Icon = achievement.icon;
              const isUnlocked =
                stats[achievement.metric] >= achievement.target;
              const progress = getProgress(achievement);

              return (
                <article
                  className={`achievement-card ${
                    isUnlocked ? "unlocked" : "locked"
                  }`}
                  key={achievement.id}
                >
                  <div className="achievement-card-top">
                    <div
                      className={`achievement-badge ${
                        isUnlocked ? "earned" : ""
                      }`}
                    >
                      <Icon size={28} />
                    </div>

                    {isUnlocked ? (
                      <span className="achievement-earned-label">
                        <CheckCircle2 size={13} />
                        Unlocked
                      </span>
                    ) : (
                      <span className="achievement-locked-label">
                        <Lock size={12} />
                        Locked
                      </span>
                    )}
                  </div>

                  <span className="achievement-category">
                    {achievement.category}
                  </span>

                  <h3>{achievement.title}</h3>
                  <p>{achievement.description}</p>

                  <div className="achievement-card-progress">
                    <div className="achievement-progress-label">
                      <span>Progress</span>
                      <strong>
                        {achievement.metric === "completedMinutes"
                          ? formatMinutes(progress.current)
                          : progress.current}
                        {" / "}
                        {achievement.metric === "completedMinutes"
                          ? formatMinutes(achievement.target)
                          : achievement.target}
                      </strong>
                    </div>

                    <div className="achievement-small-track">
                      <div
                        className="achievement-small-fill"
                        style={{
                          width: `${progress.percentage}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="achievement-card-footer">
                    <span>
                      <Star size={14} />
                      {achievement.points} points
                    </span>

                    {isUnlocked && (
                      <span className="achievement-earned-check">
                        <CheckCircle2 size={17} />
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {!loading && !error && unlocked.length > 0 && (
        <section className="achievement-congratulations">
          <div className="achievement-congrats-icon">
            <Award size={25} />
          </div>
          <div>
            <h3>Keep building your learning streak!</h3>
            <p>
              You have earned {unlocked.length} of{" "}
              {achievementsList.length} available achievements. Every
              completed session brings you closer to another milestone.
            </p>
          </div>
        </section>
      )}
    </div>
  );
};

export default Achievements;
