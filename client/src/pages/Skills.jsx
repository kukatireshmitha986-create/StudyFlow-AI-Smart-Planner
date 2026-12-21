
import { useEffect, useState } from "react";
import {
  Brain,
  Plus,
  Trash2,
  Code2,
  Database,
  BarChart3,
  MessageCircle,
  Target,
  TrendingUp,
  Sparkles,
  X,
} from "lucide-react";
import "./Skills.css";

const STORAGE_KEY = "studyflow_skills";

const initialSkills = [
  { id: 1, name: "Python", category: "Programming", level: 65 },
  { id: 2, name: "SQL", category: "Data Analytics", level: 55 },
  { id: 3, name: "Excel", category: "Data Analytics", level: 75 },
  { id: 4, name: "Communication", category: "Soft Skills", level: 70 },
];

const categories = [
  "Programming",
  "Data Analytics",
  "AI & Machine Learning",
  "Web Development",
  "Soft Skills",
  "Other",
];

const getCategoryIcon = (category) => {
  if (category === "Programming") return Code2;
  if (category === "Data Analytics") return BarChart3;
  if (category === "AI & Machine Learning") return Brain;
  if (category === "Web Development") return Database;
  return MessageCircle;
};

const Skills = () => {
  const [skills, setSkills] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : initialSkills;
    } catch {
      return initialSkills;
    }
  });

  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("All");
  const [formData, setFormData] = useState({
    name: "",
    category: "Programming",
    level: 50,
  });
  const [formError, setFormError] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(skills));
  }, [skills]);

  const addSkill = (event) => {
    event.preventDefault();

    const name = formData.name.trim();

    if (!name) {
      setFormError("Please enter a skill name.");
      return;
    }

    if (
      skills.some(
        (skill) => skill.name.toLowerCase() === name.toLowerCase()
      )
    ) {
      setFormError("This skill already exists.");
      return;
    }

    setSkills((previous) => [
      ...previous,
      {
        id: Date.now(),
        name,
        category: formData.category,
        level: Number(formData.level),
      },
    ]);

    setFormData({
      name: "",
      category: "Programming",
      level: 50,
    });
    setFormError("");
    setShowForm(false);
  };

  const updateLevel = (id, level) => {
    setSkills((previous) =>
      previous.map((skill) =>
        skill.id === id
          ? { ...skill, level: Number(level) }
          : skill
      )
    );
  };

  const deleteSkill = (id) => {
    setSkills((previous) =>
      previous.filter((skill) => skill.id !== id)
    );
  };

  const filteredSkills =
    filter === "All"
      ? skills
      : skills.filter((skill) => skill.category === filter);

  const averageLevel =
    skills.length > 0
      ? Math.round(
          skills.reduce((total, skill) => total + skill.level, 0) /
            skills.length
        )
      : 0;

  const strongSkills = skills.filter((skill) => skill.level >= 70).length;
  const developingSkills = skills.filter(
    (skill) => skill.level < 40
  ).length;

  return (
    <main className="skills-page">
      <section className="skills-hero">
        <div>
          <span className="skills-eyebrow">
            <Sparkles size={14} />
            PERSONAL DEVELOPMENT
          </span>
          <h1>My Skills</h1>
          <p>
            Build your strengths, identify learning opportunities, and
            track your progress one skill at a time.
          </p>
        </div>

        <div className="skills-hero-icon">
          <Brain size={56} />
        </div>
      </section>

      <section className="skills-overview">
        <article className="skills-overview-card">
          <div className="skills-overview-icon purple">
            <Target size={21} />
          </div>
          <div>
            <span>Total skills</span>
            <h2>{skills.length}</h2>
            <p>Skills you're developing</p>
          </div>
        </article>

        <article className="skills-overview-card">
          <div className="skills-overview-icon green">
            <TrendingUp size={21} />
          </div>
          <div>
            <span>Average proficiency</span>
            <h2>{averageLevel}%</h2>
            <p>Across all your skills</p>
          </div>
        </article>

        <article className="skills-overview-card">
          <div className="skills-overview-icon blue">
            <Sparkles size={21} />
          </div>
          <div>
            <span>Strong skills</span>
            <h2>{strongSkills}</h2>
            <p>Proficiency of 70% or more</p>
          </div>
        </article>

        <article className="skills-overview-card">
          <div className="skills-overview-icon orange">
            <Brain size={21} />
          </div>
          <div>
            <span>In development</span>
            <h2>{developingSkills}</h2>
            <p>Below 40% proficiency</p>
          </div>
        </article>
      </section>

      <section className="skills-toolbar">
        <div>
          <span className="skills-overline">YOUR SKILL COLLECTION</span>
          <h2>Track your abilities</h2>
          <p>Update your proficiency as you learn and practice.</p>
        </div>

        <button
          className="skills-add-button"
          onClick={() => {
            setFormError("");
            setShowForm(true);
          }}
        >
          <Plus size={18} />
          Add skill
        </button>
      </section>

      <section className="skills-filters">
        {["All", ...categories].map((category) => (
          <button
            key={category}
            className={filter === category ? "active" : ""}
            onClick={() => setFilter(category)}
          >
            {category}
            {category === "All" && (
              <span>{skills.length}</span>
            )}
          </button>
        ))}
      </section>

      {filteredSkills.length === 0 ? (
        <section className="skills-empty">
          <div>
            <Brain size={34} />
          </div>
          <h3>No skills found</h3>
          <p>
            Add a skill or select another category to see your collection.
          </p>
          <button onClick={() => setShowForm(true)}>
            <Plus size={16} />
            Add your first skill
          </button>
        </section>
      ) : (
        <section className="skills-grid">
          {filteredSkills.map((skill) => {
            const Icon = getCategoryIcon(skill.category);

            return (
              <article className="skill-card" key={skill.id}>
                <div className="skill-card-top">
                  <div className="skill-card-icon">
                    <Icon size={21} />
                  </div>

                  <button
                    className="skill-delete-button"
                    onClick={() => deleteSkill(skill.id)}
                    title={`Remove ${skill.name}`}
                    aria-label={`Remove ${skill.name}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <span className="skill-category">{skill.category}</span>
                <h3>{skill.name}</h3>

                <div className="skill-level-heading">
                  <span>Proficiency</span>
                  <strong>{skill.level}%</strong>
                </div>

                <div
                  className="skill-progress-track"
                  role="progressbar"
                  aria-valuenow={skill.level}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${skill.name} proficiency`}
                >
                  <div style={{ width: `${skill.level}%` }} />
                </div>

                <div className="skill-slider-section">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={skill.level}
                    onChange={(event) =>
                      updateLevel(skill.id, event.target.value)
                    }
                    aria-label={`Update ${skill.name} proficiency`}
                  />
                  <div className="skill-level-labels">
                    <span>Beginner</span>
                    <span>Advanced</span>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {showForm && (
        <div
          className="skills-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setShowForm(false);
            }
          }}
        >
          <section
            className="skills-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="skills-modal-title"
          >
            <div className="skills-modal-heading">
              <div>
                <span className="skills-overline">GROW YOUR POTENTIAL</span>
                <h2 id="skills-modal-title">Add a new skill</h2>
              </div>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                aria-label="Close dialog"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={addSkill}>
              <label htmlFor="skill-name">Skill name</label>
              <input
                id="skill-name"
                type="text"
                placeholder="e.g. Python, Power BI, Communication"
                value={formData.name}
                onChange={(event) => {
                  setFormData({
                    ...formData,
                    name: event.target.value,
                  });
                  setFormError("");
                }}
                maxLength={60}
                autoFocus
              />

              <label htmlFor="skill-category">Category</label>
              <select
                id="skill-category"
                value={formData.category}
                onChange={(event) =>
                  setFormData({
                    ...formData,
                    category: event.target.value,
                  })
                }
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>

              <div className="skills-modal-level-heading">
                <label htmlFor="skill-level">Current proficiency</label>
                <strong>{formData.level}%</strong>
              </div>

              <input
                id="skill-level"
                className="skills-modal-range"
                type="range"
                min="0"
                max="100"
                step="5"
                value={formData.level}
                onChange={(event) =>
                  setFormData({
                    ...formData,
                    level: event.target.value,
                  })
                }
              />

              {formError && (
                <p className="skills-form-error">{formError}</p>
              )}

              <div className="skills-modal-actions">
                <button
                  type="button"
                  className="skills-cancel-button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="skills-save-button">
                  <Plus size={16} />
                  Save skill
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      <footer className="skills-footer">
        <span>StudyFlow AI · Skills development</span>
        <span>Small improvements create lasting growth.</span>
      </footer>
    </main>
  );
};

export default Skills;
