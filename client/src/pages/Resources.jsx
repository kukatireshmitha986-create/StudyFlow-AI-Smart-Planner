
import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Bookmark,
  BookmarkCheck,
  ExternalLink,
  FileText,
  Filter,
  Globe,
  GraduationCap,
  Link2,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import "./Resources.css";

const STORAGE_KEY = "studyflow_custom_resources";
const BOOKMARK_KEY = "studyflow_resource_bookmarks";

const defaultResources = [
  {
    id: "python-docs",
    title: "Python Official Documentation",
    description: "Learn Python syntax, standard libraries, tutorials, and programming concepts.",
    category: "Programming",
    type: "Documentation",
    url: "https://docs.python.org/3/",
  },
  {
    id: "w3schools-python",
    title: "Python Tutorials",
    description: "Beginner-friendly Python lessons with examples and exercises.",
    category: "Programming",
    type: "Tutorial",
    url: "https://www.w3schools.com/python/",
  },
  {
    id: "sql-tutorial",
    title: "SQL Tutorial",
    description: "Practice SQL queries, joins, filtering, grouping, and database concepts.",
    category: "Data Analytics",
    type: "Tutorial",
    url: "https://www.w3schools.com/sql/",
  },
  {
    id: "postgres-docs",
    title: "PostgreSQL Documentation",
    description: "Explore relational database concepts and SQL reference material.",
    category: "Data Analytics",
    type: "Documentation",
    url: "https://www.postgresql.org/docs/",
  },
  {
    id: "pandas-docs",
    title: "Pandas Documentation",
    description: "Learn data manipulation, cleaning, transformation, and analysis with Pandas.",
    category: "Data Analytics",
    type: "Documentation",
    url: "https://pandas.pydata.org/docs/",
  },
  {
    id: "kaggle",
    title: "Kaggle Learn",
    description: "Practice Python, Pandas, data visualization, and machine learning through interactive lessons.",
    category: "Data Analytics",
    type: "Interactive Learning",
    url: "https://www.kaggle.com/learn",
  },
  {
    id: "scikit-learn",
    title: "Scikit-learn User Guide",
    description: "Understand machine learning algorithms, preprocessing, model selection, and evaluation.",
    category: "AI & Machine Learning",
    type: "Documentation",
    url: "https://scikit-learn.org/stable/user_guide.html",
  },
  {
    id: "tensorflow",
    title: "TensorFlow Tutorials",
    description: "Explore deep learning, neural networks, and practical TensorFlow examples.",
    category: "AI & Machine Learning",
    type: "Tutorial",
    url: "https://www.tensorflow.org/tutorials",
  },
  {
    id: "huggingface",
    title: "Hugging Face Learn",
    description: "Explore natural language processing, transformers, and modern AI concepts.",
    category: "AI & Machine Learning",
    type: "Interactive Learning",
    url: "https://huggingface.co/learn",
  },
  {
    id: "react",
    title: "React Documentation",
    description: "Learn React components, hooks, state management, and modern frontend development.",
    category: "Web Development",
    type: "Documentation",
    url: "https://react.dev/learn",
  },
  {
    id: "mdn",
    title: "MDN Web Docs",
    description: "Reference material for HTML, CSS, JavaScript, and web platform technologies.",
    category: "Web Development",
    type: "Documentation",
    url: "https://developer.mozilla.org/",
  },
  {
    id: "freecodecamp",
    title: "freeCodeCamp",
    description: "Practice programming and web development with free interactive courses.",
    category: "Web Development",
    type: "Interactive Learning",
    url: "https://www.freecodecamp.org/learn/",
  },
];

const categories = [
  "All",
  "Programming",
  "Data Analytics",
  "AI & Machine Learning",
  "Web Development",
  "Other",
];

const resourceTypes = [
  "Documentation",
  "Tutorial",
  "Interactive Learning",
  "Video",
  "Article",
  "Other",
];

const getSavedResources = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

const getSavedBookmarks = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(BOOKMARK_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

const Resources = () => {
  const [customResources, setCustomResources] = useState(getSavedResources);
  const [bookmarks, setBookmarks] = useState(getSavedBookmarks);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeType, setActiveType] = useState("All");
  const [showBookmarkedOnly, setShowBookmarkedOnly] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Programming",
    type: "Documentation",
    url: "",
  });

  const [formError, setFormError] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customResources));
  }, [customResources]);

  useEffect(() => {
    localStorage.setItem(BOOKMARK_KEY, JSON.stringify(bookmarks));
  }, [bookmarks]);

  const allResources = useMemo(
    () => [...defaultResources, ...customResources],
    [customResources]
  );

  const filteredResources = useMemo(() => {
    const query = search.trim().toLowerCase();

    return allResources.filter((resource) => {
      const matchesSearch =
        !query ||
        resource.title.toLowerCase().includes(query) ||
        resource.description.toLowerCase().includes(query) ||
        resource.category.toLowerCase().includes(query);

      const matchesCategory =
        activeCategory === "All" ||
        resource.category === activeCategory;

      const matchesType =
        activeType === "All" ||
        resource.type === activeType;

      const matchesBookmark =
        !showBookmarkedOnly || bookmarks.includes(resource.id);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesType &&
        matchesBookmark
      );
    });
  }, [
    allResources,
    search,
    activeCategory,
    activeType,
    showBookmarkedOnly,
    bookmarks,
  ]);

  const bookmarkedCount = bookmarks.filter((id) =>
    allResources.some((resource) => resource.id === id)
  ).length;

  const toggleBookmark = (id) => {
    setBookmarks((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const updateForm = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFormError("");
  };

  const addResource = (event) => {
    event.preventDefault();

    const title = form.title.trim();
    const description = form.description.trim();
    const url = form.url.trim();

    if (!title || !description || !url) {
      setFormError("Please complete all fields.");
      return;
    }

    let parsedUrl;

    try {
      parsedUrl = new URL(url);

      if (!["http:", "https:"].includes(parsedUrl.protocol)) {
        throw new Error("Invalid protocol");
      }
    } catch {
      setFormError("Enter a valid website URL beginning with https:// or http://.");
      return;
    }

    const newResource = {
      ...form,
      id: `custom-${Date.now()}`,
      title,
      description,
      url: parsedUrl.href,
      custom: true,
    };

    setCustomResources((previous) => [newResource, ...previous]);

    setForm({
      title: "",
      description: "",
      category: "Programming",
      type: "Documentation",
      url: "",
    });

    setFormError("");
    setShowForm(false);
  };

  const deleteResource = (id) => {
    if (!window.confirm("Delete this custom resource?")) {
      return;
    }

    setCustomResources((previous) =>
      previous.filter((resource) => resource.id !== id)
    );

    setBookmarks((previous) =>
      previous.filter((item) => item !== id)
    );
  };

  const resetFilters = () => {
    setSearch("");
    setActiveCategory("All");
    setActiveType("All");
    setShowBookmarkedOnly(false);
  };

  return (
    <div className="resources-page">
      <section className="resources-hero">
        <div className="resources-hero-content">
          <span className="resources-eyebrow">
            <GraduationCap size={15} />
            YOUR LEARNING LIBRARY
          </span>

          <h1>Discover resources. Learn something new.</h1>

          <p>
            Keep your learning materials organized in one place.
            Explore useful documentation, tutorials, and interactive
            learning platforms.
          </p>

          <div className="resources-hero-actions">
            <button
              type="button"
              className="resources-primary-button"
              onClick={() => setShowForm(true)}
            >
              <Plus size={17} />
              Add a resource
            </button>

            <span className="resources-hero-note">
              <Bookmark size={15} />
              Save your favorite learning links
            </span>
          </div>
        </div>

        <div className="resources-hero-visual">
          <div className="resources-visual-circle">
            <BookOpen size={58} />
          </div>
          <div className="resources-floating-card">
            <BookmarkCheck size={17} />
            <span>Knowledge organized</span>
          </div>
        </div>
      </section>

      <section className="resources-stats">
        <div className="resources-stat-card">
          <div className="resources-stat-icon purple">
            <BookOpen size={21} />
          </div>
          <div>
            <strong>{allResources.length}</strong>
            <span>Available resources</span>
          </div>
        </div>

        <div className="resources-stat-card">
          <div className="resources-stat-icon blue">
            <BookmarkCheck size={21} />
          </div>
          <div>
            <strong>{bookmarkedCount}</strong>
            <span>Saved resources</span>
          </div>
        </div>

        <div className="resources-stat-card">
          <div className="resources-stat-icon green">
            <FileText size={21} />
          </div>
          <div>
            <strong>{customResources.length}</strong>
            <span>Your added resources</span>
          </div>
        </div>
      </section>

      <section className="resources-library">
        <div className="resources-section-heading">
          <div>
            <span className="resources-section-eyebrow">
              EXPLORE YOUR LIBRARY
            </span>
            <h2>Learning resources</h2>
            <p>Find material that supports your next learning goal.</p>
          </div>
        </div>

        <div className="resources-toolbar">
          <div className="resources-search">
            <Search size={18} />
            <input
              type="search"
              placeholder="Search resources, topics, or skills..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <button
            type="button"
            className={`resources-bookmark-filter ${
              showBookmarkedOnly ? "active" : ""
            }`}
            onClick={() => setShowBookmarkedOnly((previous) => !previous)}
          >
            <Bookmark size={16} />
            Saved only
          </button>
        </div>

        <div className="resources-filter-heading">
          <Filter size={15} />
          <span>Categories</span>
        </div>

        <div className="resources-category-filters">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              className={`resources-filter-chip ${
                activeCategory === category ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="resources-type-row">
          <label htmlFor="resource-type-filter">Resource type</label>
          <select
            id="resource-type-filter"
            value={activeType}
            onChange={(event) => setActiveType(event.target.value)}
          >
            <option value="All">All types</option>
            {resourceTypes.map((type) => (
              <option value={type} key={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="resources-results-heading">
          <h3>Available resources</h3>
          <span>
            {filteredResources.length}{" "}
            {filteredResources.length === 1 ? "result" : "results"}
          </span>
        </div>

        {filteredResources.length > 0 ? (
          <div className="resources-grid">
            {filteredResources.map((resource) => {
              const saved = bookmarks.includes(resource.id);

              return (
                <article
                  className="resource-card"
                  key={resource.id}
                >
                  <div className="resource-card-top">
                    <div className="resource-card-icon">
                      <Globe size={21} />
                    </div>

                    <div className="resource-card-actions">
                      <button
                        type="button"
                        className={`resource-icon-button ${
                          saved ? "saved" : ""
                        }`}
                        title={saved ? "Remove bookmark" : "Bookmark resource"}
                        aria-label={
                          saved ? "Remove bookmark" : "Bookmark resource"
                        }
                        onClick={() => toggleBookmark(resource.id)}
                      >
                        {saved ? (
                          <BookmarkCheck size={18} />
                        ) : (
                          <Bookmark size={18} />
                        )}
                      </button>

                      {resource.custom && (
                        <button
                          type="button"
                          className="resource-icon-button delete"
                          title="Delete resource"
                          aria-label="Delete resource"
                          onClick={() => deleteResource(resource.id)}
                        >
                          <Trash2 size={17} />
                        </button>
                      )}
                    </div>
                  </div>

                  <span className="resource-category">
                    {resource.category}
                  </span>

                  <h4>{resource.title}</h4>

                  <p>{resource.description}</p>

                  <div className="resource-card-footer">
                    <span className="resource-type">
                      {resource.type}
                    </span>

                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="resource-open-link"
                    >
                      Open resource
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="resources-empty">
            <div className="resources-empty-icon">
              <Search size={27} />
            </div>
            <h3>No resources found</h3>
            <p>
              Try another search or change your filters to discover
              more learning materials.
            </p>
            <button type="button" onClick={resetFilters}>
              Clear filters
            </button>
          </div>
        )}
      </section>

      <footer className="resources-footer">
        <Link2 size={16} />
        <span>
          External resources open in a new tab. Always review the
          source before relying on its content.
        </span>
      </footer>

      {showForm && (
        <div
          className="resources-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setShowForm(false);
            }
          }}
        >
          <div
            className="resources-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resources-modal-title"
          >
            <div className="resources-modal-header">
              <div>
                <span className="resources-section-eyebrow">
                  PERSONAL LIBRARY
                </span>
                <h2 id="resources-modal-title">Add a resource</h2>
                <p>Save a useful learning link for later.</p>
              </div>

              <button
                type="button"
                className="resources-modal-close"
                onClick={() => setShowForm(false)}
                aria-label="Close"
              >
                <X size={19} />
              </button>
            </div>

            <form className="resources-form" onSubmit={addResource}>
              <div className="resources-form-group">
                <label htmlFor="resource-title">Resource title</label>
                <input
                  id="resource-title"
                  name="title"
                  value={form.title}
                  onChange={updateForm}
                  placeholder="e.g. Advanced SQL Tutorial"
                  maxLength={100}
                  required
                />
              </div>

              <div className="resources-form-group">
                <label htmlFor="resource-description">Description</label>
                <textarea
                  id="resource-description"
                  name="description"
                  value={form.description}
                  onChange={updateForm}
                  placeholder="What will you learn from this resource?"
                  maxLength={300}
                  required
                />
              </div>

              <div className="resources-form-row">
                <div className="resources-form-group">
                  <label htmlFor="resource-category">Category</label>
                  <select
                    id="resource-category"
                    name="category"
                    value={form.category}
                    onChange={updateForm}
                  >
                    {categories
                      .filter((category) => category !== "All")
                      .map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                  </select>
                </div>

                <div className="resources-form-group">
                  <label htmlFor="resource-resource-type">Type</label>
                  <select
                    id="resource-resource-type"
                    name="type"
                    value={form.type}
                    onChange={updateForm}
                  >
                    {resourceTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="resources-form-group">
                <label htmlFor="resource-url">Website URL</label>
                <input
                  id="resource-url"
                  name="url"
                  type="url"
                  value={form.url}
                  onChange={updateForm}
                  placeholder="https://example.com"
                  required
                />
              </div>

              {formError && (
                <p className="resources-form-error">{formError}</p>
              )}

              <div className="resources-form-actions">
                <button
                  type="button"
                  className="resources-cancel-button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="resources-submit-button"
                >
                  <Plus size={16} />
                  Save resource
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Resources;
