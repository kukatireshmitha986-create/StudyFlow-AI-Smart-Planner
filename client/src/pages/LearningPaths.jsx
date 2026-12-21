
import { useEffect, useState } from "react";
import {
  Route,
  Target,
  BookOpen,
  Code2,
  Brain,
  BarChart3,
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronUp,
  Clock3,
  Plus,
  Trash2,
  Sparkles,
} from "lucide-react";
import "./LearningPaths.css";

const STORAGE_KEY = "studyflow_learning_paths";

const defaultPaths = [
  {
    id: "data-analyst",
    title: "Data Analyst",
    category: "Data Analytics",
    description:
      "Build practical skills to explore data, create dashboards, and communicate business insights.",
    duration: "12 weeks",
    level: "Beginner",
    icon: "analytics",
    color: "blue",
    milestones: [
      { id: "da-1", title: "Excel fundamentals and formulas", completed: false },
      { id: "da-2", title: "SQL queries and database basics", completed: false },
      { id: "da-3", title: "Python for data analysis", completed: false },
      { id: "da-4", title: "Pandas and data cleaning", completed: false },
      { id: "da-5", title: "Exploratory data analysis", completed: false },
      { id: "da-6", title: "Power BI dashboards", completed: false },
      { id: "da-7", title: "Portfolio analytics project", completed: false },
    ],
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    category: "AI & Machine Learning",
    description:
      "Understand machine learning concepts and develop models using real-world datasets.",
    duration: "14 weeks",
    level: "Intermediate",
    icon: "brain",
    color: "purple",
    milestones: [
      { id: "ml-1", title: "Python and NumPy foundations", completed: false },
      { id: "ml-2", title: "Statistics and probability", completed: false },
      { id: "ml-3", title: "Data preprocessing", completed: false },
      { id: "ml-4", title: "Regression algorithms", completed: false },
      { id: "ml-5", title: "Classification algorithms", completed: false },
      { id: "ml-6", title: "Model evaluation", completed: false },
      { id: "ml-7", title: "End-to-end ML project", completed: false },
    ],
  },
  {
    id: "python-developer",
    title: "Python Developer",
    category: "Programming",
    description:
      "Strengthen Python programming, problem solving, and application development skills.",
    duration: "10 weeks",
    level: "Beginner",
    icon: "code",
    color: "orange",
    milestones: [
      { id: "py-1", title: "Python syntax and data types", completed: false },
      { id: "py-2", title: "Conditions, loops and functions", completed: false },
      { id: "py-3", title: "Lists, dictionaries and sets", completed: false },
      { id: "py-4", title: "Object-oriented programming", completed: false },
      { id: "py-5", title: "File handling and exceptions", completed: false },
      { id: "py-6", title: "APIs and libraries", completed: false },
      { id: "py-7", title: "Build a Python application", completed: false },
    ],
  },
];

const iconMap = {
  analytics: BarChart3,
  brain: Brain,
  code: Code2,
};

const getProgress = (path) => {
  const milestones = Array.isArray(path.milestones)
    ? path.milestones
    : [];

  const total = milestones.length;
  const completed = milestones.filter(
    (milestone) => milestone.completed
  ).length;

  return {
    total,
    completed,
    percentage: total
      ? Math.round((completed / total) * 100)
      : 0,
  };
};

const loadPaths = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return defaultPaths;
    }

    const parsed = JSON.parse(saved);

    return Array.isArray(parsed) ? parsed : defaultPaths;
  } catch {
    return defaultPaths;
  }
};

const LearningPaths = () => {
  const [paths, setPaths] = useState(loadPaths);
  const [expandedPath, setExpandedPath] = useState("data-analyst");
  const [showCreateForm, setShowCreateForm] = useState(false);

  const [newPath, setNewPath] = useState({
    title: "",
    category: "Personal Learning",
    duration: "8 weeks",
  });

  const [formError, setFormError] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(paths));
    } catch (error) {
      console.error("Unable to save learning paths:", error);
    }
  }, [paths]);

  const completedPaths = paths.filter(
    (path) => getProgress(path).percentage === 100
  ).length;

  const totalMilestones = paths.reduce(
    (sum, path) => sum + getProgress(path).total,
    0
  );

  const completedMilestones = paths.reduce(
    (sum, path) => sum + getProgress(path).completed,
    0
  );

  const toggleMilestone = (pathId, milestoneId) => {
    setPaths((currentPaths) =>
      currentPaths.map((path) =>
        path.id === pathId
          ? {
              ...path,
              milestones: path.milestones.map((milestone) =>
                milestone.id === milestoneId
                  ? {
                      ...milestone,
                      completed: !milestone.completed,
                    }
                  : milestone
              ),
            }
          : path
      )
    );
  };

  const handleCreatePath = (event) => {
    event.preventDefault();

    const title = newPath.title.trim();

    if (title.length < 2) {
      setFormError("Please enter a learning path name.");
      return;
    }

    const uniqueId = `${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 8)}`;

    const createdPath = {
      id: `custom-${uniqueId}`,
      title,
      category: newPath.category,
      description:
        "Your personal learning roadmap. Add milestones as you progress.",
      duration: newPath.duration,
      level: "Personal",
      icon: "code",
      color: "green",
      milestones: [
        {
          id: `milestone-${uniqueId}`,
          title: "Define your first learning milestone",
          completed: false,
        },
      ],
    };

    setPaths((current) => [...current, createdPath]);
    setExpandedPath(createdPath.id);

    setNewPath({
      title: "",
      category: "Personal Learning",
      duration: "8 weeks",
    });

    setFormError("");
    setShowCreateForm(false);
  };

  const deletePath = (pathId) => {
    const path = paths.find((item) => item.id === pathId);

    if (!path) {
      return;
    }

    if (!window.confirm(`Delete the "${path.title}" learning path?`)) {
      return;
    }

    setPaths((current) =>
      current.filter((item) => item.id !== pathId)
    );

    if (expandedPath === pathId) {
      setExpandedPath(null);
    }
  };

  const closeCreateForm = () => {
    setShowCreateForm(false);
    setFormError("");
  };

  return (
    <div className="learning-paths-page">
      <section className="learning-paths-hero">
        <div className="learning-paths-hero-content">
          <span className="learning-paths-eyebrow">
            <Sparkles size={14} /> YOUR PERSONAL LEARNING JOURNEY
          </span>

          <h1>Learning Paths</h1>

          <p>
            Turn your career goals into clear, achievable milestones. Learn
            consistently, track your progress, and build skills step by step.
          </p>

          <div className="learning-hero-meta">
            <span>
              <Route size={14} /> Structured roadmaps
            </span>
            <span>
              <Target size={14} /> Progress tracking
            </span>
          </div>
        </div>

        <div className="learning-hero-art">
          <Route size={67} strokeWidth={1.3} />
        </div>
      </section>

      <section className="learning-summary-grid">
        <div className="learning-summary-card">
          <div className="learning-summary-icon purple">
            <Route size={20} />
          </div>

          <div>
            <span>Learning paths</span>
            <h2>{paths.length}</h2>
            <p>Available roadmaps</p>
          </div>
        </div>

        <div className="learning-summary-card">
          <div className="learning-summary-icon green">
            <CheckCircle2 size={20} />
          </div>

          <div>
            <span>Completed milestones</span>
            <h2>{completedMilestones}</h2>
            <p>Out of {totalMilestones} milestones</p>
          </div>
        </div>

        <div className="learning-summary-card">
          <div className="learning-summary-icon blue">
            <Target size={20} />
          </div>

          <div>
            <span>Completed paths</span>
            <h2>{completedPaths}</h2>
            <p>Fully completed roadmaps</p>
          </div>
        </div>
      </section>

      <div className="learning-paths-heading">
        <div>
          <span className="learning-section-label">YOUR ROADMAPS</span>
          <h2>Choose your learning direction</h2>
          <p>Expand a roadmap to work through its milestones.</p>
        </div>

        <button
          type="button"
          className="learning-create-button"
          onClick={() => setShowCreateForm(true)}
        >
          <Plus size={16} /> Create path
        </button>
      </div>

      <section className="learning-path-list">
        {paths.length === 0 ? (
          <div className="learning-empty">
            <Route size={34} />
            <h3>No learning paths yet</h3>
            <p>
              Create your first roadmap to organize your learning goals.
            </p>

            <button
              type="button"
              onClick={() => setShowCreateForm(true)}
            >
              <Plus size={15} /> Create learning path
            </button>
          </div>
        ) : (
          paths.map((path) => {
            const progress = getProgress(path);
            const Icon = iconMap[path.icon] || BookOpen;
            const isExpanded = expandedPath === path.id;

            return (
              <article className="learning-path-card" key={path.id}>
                <div className="learning-path-main">
                  <div className={`learning-path-icon ${path.color}`}>
                    <Icon size={24} />
                  </div>

                  <div className="learning-path-info">
                    <div className="learning-path-tags">
                      <span>{path.category}</span>
                      <span>{path.level}</span>
                    </div>

                    <h3>{path.title}</h3>
                    <p>{path.description}</p>

                    <div className="learning-path-meta">
                      <span>
                        <Clock3 size={13} /> {path.duration}
                      </span>

                      <span>
                        <CheckCircle2 size={13} />
                        {progress.completed}/{progress.total} milestones
                      </span>
                    </div>
                  </div>

                  <div className="learning-path-progress">
                    <div className="learning-progress-number">
                      {progress.percentage}%
                    </div>

                    <div className="learning-progress-track">
                      <div
                        style={{
                          width: `${progress.percentage}%`,
                        }}
                      />
                    </div>

                    <span>Overall progress</span>
                  </div>

                  <div className="learning-path-actions">
                    <button
                      type="button"
                      className="learning-expand-button"
                      onClick={() =>
                        setExpandedPath(
                          isExpanded ? null : path.id
                        )
                      }
                      aria-label={
                        isExpanded
                          ? "Collapse roadmap"
                          : "Expand roadmap"
                      }
                    >
                      {isExpanded ? (
                        <ChevronUp size={19} />
                      ) : (
                        <ChevronDown size={19} />
                      )}
                    </button>

                    <button
                      type="button"
                      className="learning-delete-button"
                      onClick={() => deletePath(path.id)}
                      aria-label={`Delete ${path.title}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="learning-milestones">
                    <div className="learning-milestones-heading">
                      <div>
                        <span className="learning-section-label">
                          ROADMAP CHECKLIST
                        </span>
                        <h4>Learning milestones</h4>
                      </div>

                      <span>
                        {progress.completed} of {progress.total} complete
                      </span>
                    </div>

                    <div className="learning-milestone-list">
                      {path.milestones.map((milestone, index) => (
                        <button
                          type="button"
                          key={milestone.id}
                          className={`learning-milestone ${
                            milestone.completed ? "completed" : ""
                          }`}
                          onClick={() =>
                            toggleMilestone(path.id, milestone.id)
                          }
                        >
                          <span className="learning-milestone-number">
                            {milestone.completed ? (
                              <CheckCircle2 size={18} />
                            ) : (
                              <Circle size={18} />
                            )}
                          </span>

                          <span className="learning-milestone-title">
                            <small>
                              STEP {String(index + 1).padStart(2, "0")}
                            </small>
                            {milestone.title}
                          </span>

                          <span className="learning-milestone-state">
                            {milestone.completed
                              ? "Completed"
                              : "Mark complete"}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })
        )}
      </section>

      <div className="learning-paths-footer">
        <span>STUDYFLOW AI</span>
        <span>Your progress is saved in this browser.</span>
      </div>

      {showCreateForm && (
        <div
          className="learning-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeCreateForm();
            }
          }}
        >
          <div
            className="learning-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="learning-modal-title"
          >
            <div className="learning-modal-heading">
              <div>
                <span className="learning-section-label">
                  PERSONAL ROADMAP
                </span>
                <h2 id="learning-modal-title">
                  Create a learning path
                </h2>
              </div>

              <button
                type="button"
                onClick={closeCreateForm}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleCreatePath}>
              <label htmlFor="learning-path-title">
                Path name
              </label>

              <input
                id="learning-path-title"
                type="text"
                placeholder="e.g. Full Stack Development"
                value={newPath.title}
                onChange={(event) =>
                  setNewPath((current) => ({
                    ...current,
                    title: event.target.value,
                  }))
                }
                maxLength={80}
                required
              />

              <label htmlFor="learning-path-category">
                Category
              </label>

              <select
                id="learning-path-category"
                value={newPath.category}
                onChange={(event) =>
                  setNewPath((current) => ({
                    ...current,
                    category: event.target.value,
                  }))
                }
              >
                <option>Personal Learning</option>
                <option>Data Analytics</option>
                <option>Programming</option>
                <option>AI & Machine Learning</option>
                <option>Web Development</option>
                <option>Other</option>
              </select>

              <label htmlFor="learning-path-duration">
                Target duration
              </label>

              <select
                id="learning-path-duration"
                value={newPath.duration}
                onChange={(event) =>
                  setNewPath((current) => ({
                    ...current,
                    duration: event.target.value,
                  }))
                }
              >
                <option>4 weeks</option>
                <option>8 weeks</option>
                <option>12 weeks</option>
                <option>16 weeks</option>
                <option>20 weeks</option>
              </select>

              {formError && (
                <p className="learning-form-error" role="alert">
                  {formError}
                </p>
              )}

              <div className="learning-modal-actions">
                <button
                  type="button"
                  className="learning-cancel-button"
                  onClick={closeCreateForm}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="learning-save-button"
                >
                  <Plus size={15} /> Create path
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default LearningPaths;
