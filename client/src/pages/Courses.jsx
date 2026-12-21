
import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Search,
  Clock3,
  GraduationCap,
  PlayCircle,
  CheckCircle2,
  Bookmark,
  BookmarkCheck,
  Code2,
  Database,
  Brain,
  BarChart3,
  Sparkles,
  X,
} from "lucide-react";
import "./Courses.css";

const STORAGE_KEY = "studyflow_courses_progress";

const courseCatalog = [
  {
    id: "excel",
    title: "Excel for Data Analysis",
    category: "Data Analytics",
    level: "Beginner",
    duration: "4 weeks",
    lessons: 12,
    description:
      "Learn spreadsheet fundamentals, formulas, data cleaning, and practical analysis.",
    skills: ["Excel formulas", "Pivot tables", "Data cleaning"],
    icon: "analytics",
    color: "green",
    lessonsList: [
      "Spreadsheet fundamentals",
      "Essential formulas and functions",
      "Sorting and filtering",
      "Data validation",
      "Pivot tables",
      "Charts and dashboards",
    ],
  },
  {
    id: "sql",
    title: "SQL and Database Foundations",
    category: "Data Analytics",
    level: "Beginner",
    duration: "5 weeks",
    lessons: 14,
    description:
      "Understand relational databases and write queries to retrieve and analyze data.",
    skills: ["SQL", "Joins", "Aggregations"],
    icon: "database",
    color: "blue",
    lessonsList: [
      "Database fundamentals",
      "SELECT and WHERE queries",
      "Sorting and grouping",
      "Aggregate functions",
      "INNER and OUTER JOIN",
      "Subqueries",
      "SQL practice project",
    ],
  },
  {
    id: "python",
    title: "Python Programming Essentials",
    category: "Programming",
    level: "Beginner",
    duration: "6 weeks",
    lessons: 18,
    description:
      "Build a strong Python foundation through syntax, functions, collections, and projects.",
    skills: ["Python", "Problem solving", "Functions"],
    icon: "code",
    color: "orange",
    lessonsList: [
      "Python setup and syntax",
      "Variables and data types",
      "Conditions and loops",
      "Functions",
      "Lists and dictionaries",
      "Object-oriented programming",
      "Build a Python application",
    ],
  },
  {
    id: "pandas",
    title: "Data Analysis with Pandas",
    category: "Data Analytics",
    level: "Intermediate",
    duration: "4 weeks",
    lessons: 10,
    description:
      "Manipulate datasets, handle missing values, transform columns, and summarize data.",
    skills: ["Pandas", "NumPy", "EDA"],
    icon: "analytics",
    color: "purple",
    lessonsList: [
      "Series and DataFrames",
      "Loading datasets",
      "Data inspection",
      "Missing-value handling",
      "Filtering and transformation",
      "Grouping and aggregation",
    ],
  },
  {
    id: "ml",
    title: "Machine Learning Fundamentals",
    category: "AI & Machine Learning",
    level: "Intermediate",
    duration: "8 weeks",
    lessons: 20,
    description:
      "Explore supervised learning, model evaluation, and practical machine learning workflows.",
    skills: ["Scikit-learn", "Regression", "Classification"],
    icon: "brain",
    color: "pink",
    lessonsList: [
      "Introduction to machine learning",
      "Data preprocessing",
      "Linear regression",
      "Classification",
      "Decision trees",
      "Model evaluation",
      "Build an ML project",
    ],
  },
  {
    id: "powerbi",
    title: "Power BI Dashboard Development",
    category: "Data Analytics",
    level: "Intermediate",
    duration: "5 weeks",
    lessons: 13,
    description:
      "Transform business data into interactive reports and meaningful visual insights.",
    skills: ["Power BI", "DAX", "Visualization"],
    icon: "analytics",
    color: "yellow",
    lessonsList: [
      "Power BI interface",
      "Import and transform data",
      "Data modelling",
      "DAX fundamentals",
      "Charts and visualizations",
      "Build an interactive dashboard",
    ],
  },
];

const categories = [
  "All",
  "Data Analytics",
  "Programming",
  "AI & Machine Learning",
];

const iconMap = {
  analytics: BarChart3,
  database: Database,
  code: Code2,
  brain: Brain,
};

const Courses = () => {
  const [progress, setProgress] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
      return {};
    }
  });

  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showEnrolledOnly, setShowEnrolledOnly] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const enrolledCount = Object.keys(progress).filter(
    (id) => progress[id]?.enrolled
  ).length;

  const completedCourses = Object.keys(progress).filter(
    (id) =>
      progress[id]?.enrolled &&
      progress[id]?.completedLessons?.length ===
        courseCatalog.find((course) => course.id === id)?.lessonsList.length
  ).length;

  const filteredCourses = useMemo(() => {
    return courseCatalog.filter((course) => {
      const matchesCategory =
        activeCategory === "All" || course.category === activeCategory;

      const query = searchTerm.trim().toLowerCase();

      const matchesSearch =
        !query ||
        course.title.toLowerCase().includes(query) ||
        course.description.toLowerCase().includes(query) ||
        course.skills.some((skill) => skill.toLowerCase().includes(query));

      const matchesEnrolled =
        !showEnrolledOnly || progress[course.id]?.enrolled;

      return matchesCategory && matchesSearch && matchesEnrolled;
    });
  }, [activeCategory, searchTerm, showEnrolledOnly, progress]);

  const getCourseProgress = (course) => {
    const completed = progress[course.id]?.completedLessons?.length || 0;
    const total = course.lessonsList.length;

    return {
      completed,
      total,
      percentage: Math.round((completed / total) * 100),
    };
  };

  const enrollCourse = (courseId) => {
    setProgress((current) => ({
      ...current,
      [courseId]: {
        enrolled: true,
        completedLessons: current[courseId]?.completedLessons || [],
      },
    }));
  };

  const toggleLesson = (courseId, lessonIndex) => {
    setProgress((current) => {
      const existing = current[courseId] || {
        enrolled: true,
        completedLessons: [],
      };

      const completedLessons = existing.completedLessons || [];
      const isCompleted = completedLessons.includes(lessonIndex);

      return {
        ...current,
        [courseId]: {
          enrolled: true,
          completedLessons: isCompleted
            ? completedLessons.filter((item) => item !== lessonIndex)
            : [...completedLessons, lessonIndex],
        },
      };
    });
  };

  return (
    <div className="courses-page">
      <section className="courses-hero">
        <div className="courses-hero-content">
          <span className="courses-eyebrow">
            <Sparkles size={14} /> LEARN • PRACTICE • GROW
          </span>
          <h1>Explore Courses</h1>
          <p>
            Discover structured learning content, develop practical skills,
            and track your learning progress in one place.
          </p>
          <div className="courses-hero-meta">
            <span><BookOpen size={14} /> {courseCatalog.length} learning tracks</span>
            <span><GraduationCap size={14} /> Skill-focused learning</span>
          </div>
        </div>
        <div className="courses-hero-icon">
          <GraduationCap size={65} strokeWidth={1.3} />
        </div>
      </section>

      <section className="courses-stats">
        <div className="courses-stat-card">
          <div className="courses-stat-icon purple">
            <BookOpen size={20} />
          </div>
          <div>
            <span>Available courses</span>
            <h2>{courseCatalog.length}</h2>
          </div>
        </div>

        <div className="courses-stat-card">
          <div className="courses-stat-icon blue">
            <Bookmark size={20} />
          </div>
          <div>
            <span>My enrolled courses</span>
            <h2>{enrolledCount}</h2>
          </div>
        </div>

        <div className="courses-stat-card">
          <div className="courses-stat-icon green">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <span>Completed courses</span>
            <h2>{completedCourses}</h2>
          </div>
        </div>
      </section>

      <section className="courses-section">
        <div className="courses-heading">
          <div>
            <span className="courses-section-label">LEARNING LIBRARY</span>
            <h2>Find your next skill</h2>
            <p>Choose a course that matches your learning goals.</p>
          </div>
        </div>

        <div className="courses-controls">
          <div className="courses-search">
            <Search size={17} />
            <input
              type="search"
              placeholder="Search courses or skills..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>

          <button
            type="button"
            className={`courses-enrolled-filter ${
              showEnrolledOnly ? "active" : ""
            }`}
            onClick={() => setShowEnrolledOnly((current) => !current)}
          >
            <BookmarkCheck size={15} />
            My courses
          </button>
        </div>

        <div className="courses-categories">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={activeCategory === category ? "active" : ""}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredCourses.length === 0 ? (
          <div className="courses-empty">
            <Search size={32} />
            <h3>No courses found</h3>
            <p>Try another search or change the selected category.</p>
            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setActiveCategory("All");
                setShowEnrolledOnly(false);
              }}
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="courses-grid">
            {filteredCourses.map((course) => {
              const Icon = iconMap[course.icon] || BookOpen;
              const courseProgress = getCourseProgress(course);
              const isEnrolled = Boolean(progress[course.id]?.enrolled);

              return (
                <article className="course-card" key={course.id}>
                  <div className={`course-card-art ${course.color}`}>
                    <div className="course-art-icon">
                      <Icon size={30} />
                    </div>
                    <span>{course.category}</span>
                    {isEnrolled && (
                      <span className="course-enrolled-badge">
                        <CheckCircle2 size={12} /> Enrolled
                      </span>
                    )}
                  </div>

                  <div className="course-card-body">
                    <div className="course-card-meta">
                      <span>{course.level}</span>
                      <span><Clock3 size={12} /> {course.duration}</span>
                    </div>

                    <h3>{course.title}</h3>
                    <p>{course.description}</p>

                    <div className="course-skills">
                      {course.skills.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>

                    {isEnrolled && (
                      <div className="course-progress-section">
                        <div>
                          <span>Your progress</span>
                          <strong>{courseProgress.percentage}%</strong>
                        </div>
                        <div className="course-progress-track">
                          <div
                            style={{
                              width: `${courseProgress.percentage}%`,
                            }}
                          />
                        </div>
                        <small>
                          {courseProgress.completed} of {courseProgress.total} lessons completed
                        </small>
                      </div>
                    )}

                    <button
                      type="button"
                      className="course-open-button"
                      onClick={() => setSelectedCourse(course)}
                    >
                      {isEnrolled ? (
                        <>
                          <PlayCircle size={16} /> Continue learning
                        </>
                      ) : (
                        <>
                          <BookOpen size={16} /> View course
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <footer className="courses-footer">
        <span>STUDYFLOW AI</span>
        <span>Course progress is saved in this browser.</span>
      </footer>

      {selectedCourse && (
        <div
          className="course-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedCourse(null);
            }
          }}
        >
          <div className="course-modal">
            <div className="course-modal-header">
              <div>
                <span className="courses-section-label">COURSE DETAILS</span>
                <h2>{selectedCourse.title}</h2>
                <p>{selectedCourse.description}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                aria-label="Close course"
              >
                <X size={19} />
              </button>
            </div>

            {!progress[selectedCourse.id]?.enrolled ? (
              <div className="course-enroll-section">
                <div className="course-enroll-info">
                  <span><Clock3 size={14} /> {selectedCourse.duration}</span>
                  <span><BookOpen size={14} /> {selectedCourse.lessons} lessons</span>
                  <span><GraduationCap size={14} /> {selectedCourse.level}</span>
                </div>
                <p>
                  Enroll to start tracking your progress through this learning
                  roadmap.
                </p>
                <button
                  type="button"
                  onClick={() => enrollCourse(selectedCourse.id)}
                >
                  <BookmarkCheck size={16} /> Enroll in course
                </button>
              </div>
            ) : (
              <div className="course-lesson-section">
                <div className="course-lesson-heading">
                  <h3>Course lessons</h3>
                  <span>
                    {getCourseProgress(selectedCourse).completed}/
                    {getCourseProgress(selectedCourse).total} completed
                  </span>
                </div>

                {selectedCourse.lessonsList.map((lesson, index) => {
                  const isCompleted = (
                    progress[selectedCourse.id]?.completedLessons || []
                  ).includes(index);

                  return (
                    <button
                      type="button"
                      key={`${selectedCourse.id}-${index}`}
                      className={`course-lesson-row ${
                        isCompleted ? "completed" : ""
                      }`}
                      onClick={() => toggleLesson(selectedCourse.id, index)}
                    >
                      {isCompleted ? (
                        <CheckCircle2 size={18} />
                      ) : (
                        <CirclePlaceholder />
                      )}
                      <span>
                        <small>LESSON {String(index + 1).padStart(2, "0")}</small>
                        {lesson}
                      </span>
                      <strong>
                        {isCompleted ? "Completed" : "Mark complete"}
                      </strong>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="course-modal-footer">
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const CirclePlaceholder = () => (
  <span className="course-lesson-circle" aria-hidden="true" />
);

export default Courses;
