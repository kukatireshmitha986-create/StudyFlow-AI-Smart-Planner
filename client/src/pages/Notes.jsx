
import { useEffect, useMemo, useState } from "react";
import {
  NotebookPen,
  Plus,
  Search,
  Pin,
  PinOff,
  Trash2,
  Pencil,
  X,
  Save,
  BookOpen,
  Clock3,
  FileText,
  Sparkles,
  Layers3,
  SearchX,
} from "lucide-react";
import "./Notes.css";

const STORAGE_KEY = "studyflow_notes";

const initialNotes = [
  {
    id: "note-1",
    title: "SQL Fundamentals",
    subject: "Database",
    content:
      "SELECT retrieves data from a table.\n\nWHERE filters rows based on conditions.\n\nGROUP BY groups rows for aggregate calculations.\n\nPractice: Write queries using COUNT, SUM, AVG and JOIN.",
    pinned: true,
    updatedAt: new Date().toISOString(),
  },
  {
    id: "note-2",
    title: "Python Data Analysis",
    subject: "Python",
    content:
      "Important libraries:\n\n• NumPy — numerical computing\n• Pandas — data manipulation\n• Matplotlib — data visualization\n• Seaborn — statistical visualization\n\nRemember to inspect missing values before analysis.",
    pinned: false,
    updatedAt: new Date().toISOString(),
  },
  {
    id: "note-3",
    title: "Machine Learning Concepts",
    subject: "Machine Learning",
    content:
      "Supervised learning uses labelled data.\n\nUnsupervised learning discovers patterns in unlabelled data.\n\nCommon evaluation metrics include accuracy, precision, recall, F1-score and RMSE.",
    pinned: false,
    updatedAt: new Date().toISOString(),
  },
];

const readNotes = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return initialNotes;

    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : initialNotes;
  } catch {
    return initialNotes;
  }
};

const countWords = (content = "") =>
  content.trim() ? content.trim().split(/\s+/).length : 0;

const formatUpdated = (date) => {
  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "Recently updated";

  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const Notes = () => {
  const [notes, setNotes] = useState(readNotes);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeSubject, setActiveSubject] = useState("All");
  const [selectedNoteId, setSelectedNoteId] = useState(null);
  const [showEditor, setShowEditor] = useState(false);
  const [formError, setFormError] = useState("");

  const [form, setForm] = useState({
    title: "",
    subject: "General",
    content: "",
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch (error) {
      console.error("Unable to save notes:", error);
    }
  }, [notes]);

  const subjects = useMemo(
    () => [
      "All",
      ...new Set(notes.map((note) => note.subject).filter(Boolean)),
    ],
    [notes]
  );

  const filteredNotes = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return [...notes]
      .filter((note) => {
        const matchesSubject =
          activeSubject === "All" || note.subject === activeSubject;

        const matchesSearch =
          !query ||
          note.title.toLowerCase().includes(query) ||
          note.subject.toLowerCase().includes(query) ||
          note.content.toLowerCase().includes(query);

        return matchesSubject && matchesSearch;
      })
      .sort((a, b) => {
        if (a.pinned !== b.pinned) {
          return Number(b.pinned) - Number(a.pinned);
        }

        return new Date(b.updatedAt) - new Date(a.updatedAt);
      });
  }, [notes, searchTerm, activeSubject]);

  const pinnedCount = notes.filter((note) => note.pinned).length;

  const wordCount = notes.reduce(
    (total, note) => total + countWords(note.content),
    0
  );

  const openCreateEditor = () => {
    setSelectedNoteId(null);
    setForm({
      title: "",
      subject: "General",
      content: "",
    });
    setFormError("");
    setShowEditor(true);
  };

  const openEditEditor = (note) => {
    setSelectedNoteId(note.id);
    setForm({
      title: note.title,
      subject: note.subject,
      content: note.content,
    });
    setFormError("");
    setShowEditor(true);
  };

  const closeEditor = () => {
    setShowEditor(false);
    setSelectedNoteId(null);
    setFormError("");
  };

  const saveNote = (event) => {
    event.preventDefault();

    if (form.title.trim().length < 2) {
      setFormError("Please enter a title with at least 2 characters.");
      return;
    }

    if (!form.content.trim()) {
      setFormError("Please add some study content.");
      return;
    }

    const now = new Date().toISOString();

    if (selectedNoteId) {
      setNotes((current) =>
        current.map((note) =>
          note.id === selectedNoteId
            ? {
                ...note,
                title: form.title.trim(),
                subject: form.subject,
                content: form.content.trim(),
                updatedAt: now,
              }
            : note
        )
      );
    } else {
      const newNote = {
        id: `note-${Date.now()}`,
        title: form.title.trim(),
        subject: form.subject,
        content: form.content.trim(),
        pinned: false,
        updatedAt: now,
      };

      setNotes((current) => [newNote, ...current]);
    }

    closeEditor();
  };

  const deleteNote = (noteId) => {
    const note = notes.find((item) => item.id === noteId);

    if (!note) return;

    if (!window.confirm(`Delete "${note.title}"?`)) return;

    setNotes((current) =>
      current.filter((item) => item.id !== noteId)
    );
  };

  const togglePin = (noteId) => {
    setNotes((current) =>
      current.map((note) =>
        note.id === noteId
          ? { ...note, pinned: !note.pinned }
          : note
      )
    );
  };

  const clearFilters = () => {
    setSearchTerm("");
    setActiveSubject("All");
  };

  return (
    <div className="notes-page">
      <section className="notes-hero">
        <div className="notes-hero-content">
          <span className="notes-eyebrow">
            <Sparkles size={14} />
            YOUR PERSONAL KNOWLEDGE SPACE
          </span>

          <h1>Study Notes</h1>

          <p>
            Capture important concepts, organize your subject notes,
            and keep your learning resources easy to revisit.
          </p>

          <div className="notes-hero-meta">
            <span>
              <NotebookPen size={15} />
              Personal notebook
            </span>
            <span>
              <Save size={15} />
              Automatic browser saving
            </span>
          </div>
        </div>

        <div className="notes-hero-icon">
          <NotebookPen size={65} strokeWidth={1.3} />
        </div>
      </section>

      <section className="notes-stats">
        <div className="notes-stat-card">
          <div className="notes-stat-icon purple">
            <FileText size={21} />
          </div>
          <div>
            <span>Total notes</span>
            <h2>{notes.length}</h2>
          </div>
        </div>

        <div className="notes-stat-card">
          <div className="notes-stat-icon orange">
            <Pin size={21} />
          </div>
          <div>
            <span>Pinned notes</span>
            <h2>{pinnedCount}</h2>
          </div>
        </div>

        <div className="notes-stat-card">
          <div className="notes-stat-icon blue">
            <BookOpen size={21} />
          </div>
          <div>
            <span>Words collected</span>
            <h2>{wordCount.toLocaleString("en-IN")}</h2>
          </div>
        </div>
      </section>

      <section className="notes-workspace">
        <div className="notes-section-heading">
          <div>
            <span className="notes-section-label">
              KNOWLEDGE LIBRARY
            </span>
            <h2>Your study notebook</h2>
            <p>Keep your key ideas organized in one place.</p>
          </div>

          <button
            type="button"
            className="notes-create-button"
            onClick={openCreateEditor}
          >
            <Plus size={17} />
            New note
          </button>
        </div>

        <div className="notes-toolbar">
          <div className="notes-search">
            <Search size={18} />

            <input
              type="search"
              placeholder="Search titles, subjects, or content..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />

            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <span className="notes-result-count">
            {filteredNotes.length}{" "}
            {filteredNotes.length === 1 ? "note" : "notes"} found
          </span>
        </div>

        <div className="notes-subject-filters">
          {subjects.map((subject) => (
            <button
              key={subject}
              type="button"
              className={activeSubject === subject ? "active" : ""}
              onClick={() => setActiveSubject(subject)}
            >
              {subject}
            </button>
          ))}
        </div>

        {filteredNotes.length === 0 ? (
          <div className="notes-empty">
            <div className="notes-empty-icon">
              <SearchX size={32} />
            </div>

            <h3>No notes found</h3>

            <p>
              {notes.length === 0
                ? "Create your first note to start building your knowledge library."
                : "Try a different search term or subject filter."}
            </p>

            {notes.length === 0 ? (
              <button type="button" onClick={openCreateEditor}>
                <Plus size={16} />
                Create first note
              </button>
            ) : (
              <button type="button" onClick={clearFilters}>
                Clear filters
              </button>
            )}
          </div>
        ) : (
          <div className="notes-grid">
            {filteredNotes.map((note) => (
              <article className="note-card" key={note.id}>
                <div className="note-card-top">
                  <span className="note-subject-tag">
                    <Layers3 size={12} />
                    {note.subject}
                  </span>

                  <div className="note-card-actions">
                    <button
                      type="button"
                      onClick={() => togglePin(note.id)}
                      aria-label={
                        note.pinned ? "Unpin note" : "Pin note"
                      }
                      title={note.pinned ? "Unpin note" : "Pin note"}
                      className={note.pinned ? "is-pinned" : ""}
                    >
                      {note.pinned ? (
                        <PinOff size={15} />
                      ) : (
                        <Pin size={15} />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => openEditEditor(note)}
                      aria-label="Edit note"
                      title="Edit note"
                    >
                      <Pencil size={15} />
                    </button>

                    <button
                      type="button"
                      className="note-delete-action"
                      onClick={() => deleteNote(note.id)}
                      aria-label="Delete note"
                      title="Delete note"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  className="note-card-content"
                  onClick={() => openEditEditor(note)}
                  aria-label={`Edit ${note.title}`}
                >
                  <h3>{note.title}</h3>
                  <p>{note.content}</p>
                </button>

                <div className="note-card-footer">
                  <span>
                    <Clock3 size={13} />
                    {formatUpdated(note.updatedAt)}
                  </span>

                  <span>{countWords(note.content)} words</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer className="notes-footer">
        <span>STUDYFLOW AI</span>
        <span>Your notes are stored locally in this browser.</span>
      </footer>

      {showEditor && (
        <div
          className="notes-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeEditor();
            }
          }}
        >
          <div
            className="notes-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="notes-editor-title"
          >
            <div className="notes-modal-heading">
              <div>
                <span className="notes-section-label">
                  {selectedNoteId
                    ? "UPDATE YOUR NOTES"
                    : "NEW STUDY NOTE"}
                </span>

                <h2 id="notes-editor-title">
                  {selectedNoteId ? "Edit note" : "Create a note"}
                </h2>

                <p>Save your important concepts and study points.</p>
              </div>

              <button
                type="button"
                onClick={closeEditor}
                aria-label="Close editor"
              >
                <X size={19} />
              </button>
            </div>

            <form className="notes-form" onSubmit={saveNote}>
              <div className="notes-form-group">
                <label htmlFor="note-title">Note title</label>
                <input
                  id="note-title"
                  type="text"
                  placeholder="Enter a meaningful title..."
                  value={form.title}
                  onChange={(event) =>
                    setForm({ ...form, title: event.target.value })
                  }
                  maxLength={100}
                  required
                />
              </div>

              <div className="notes-form-group">
                <label htmlFor="note-subject">Subject</label>
                <select
                  id="note-subject"
                  value={form.subject}
                  onChange={(event) =>
                    setForm({ ...form, subject: event.target.value })
                  }
                >
                  <option>General</option>
                  <option>Python</option>
                  <option>Database</option>
                  <option>Data Analytics</option>
                  <option>Machine Learning</option>
                  <option>Mathematics</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="notes-form-group">
                <label htmlFor="note-content">Study content</label>
                <textarea
                  id="note-content"
                  placeholder="Write your concepts, examples, and important points..."
                  value={form.content}
                  onChange={(event) =>
                    setForm({ ...form, content: event.target.value })
                  }
                  rows={9}
                  maxLength={10000}
                  required
                />
              </div>

              <div className="notes-editor-word-count">
                {countWords(form.content)} words
              </div>

              {formError && (
                <p className="notes-form-error">{formError}</p>
              )}

              <div className="notes-modal-actions">
                <button
                  type="button"
                  className="notes-cancel-button"
                  onClick={closeEditor}
                >
                  Cancel
                </button>

                <button type="submit" className="notes-save-button">
                  <Save size={16} />
                  {selectedNoteId ? "Save changes" : "Save note"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Notes;
