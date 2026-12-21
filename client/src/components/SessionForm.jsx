import { useState } from "react";
import { X, PlusCircle } from "lucide-react";
import api from "../services/api";

// Get the current date using the user's local timezone.
const getLocalDate = () => {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const SessionForm = ({ onClose, onSessionCreated }) => {
  const [formData, setFormData] = useState({
    subject: "",
    topic: "",
    studyDate: getLocalDate(),
    duration: 60,
    reminderTime: "18:00",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (error) {
      setError("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const subject = formData.subject.trim();
    const topic = formData.topic.trim();
    const duration = Number(formData.duration);

    if (subject.length < 2 || subject.length > 100) {
      setError("Subject must contain between 2 and 100 characters.");
      return;
    }

    if (topic.length < 2 || topic.length > 200) {
      setError("Topic must contain between 2 and 200 characters.");
      return;
    }

    if (!Number.isInteger(duration) || duration < 1) {
      setError("Duration must be a whole number of at least 1 minute.");
      return;
    }

    if (!formData.studyDate) {
      setError("Please select a study date.");
      return;
    }

    if (!formData.reminderTime) {
      setError("Please select a reminder time.");
      return;
    }

    try {
      setLoading(true);

      await api.post("/sessions", {
        subject,
        topic,
        studyDate: formData.studyDate,
        duration,
        reminderTime: formData.reminderTime,
      });

      await onSessionCreated();
      onClose();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to create study session. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div
        className="session-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="session-form-title"
      >
        <div className="modal-header">
          <div>
            <span className="auth-eyebrow">PLAN YOUR LEARNING</span>
            <h2 id="session-form-title">Add Study Session</h2>
          </div>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close form"
            disabled={loading}
          >
            <X size={21} />
          </button>
        </div>

        {error && (
          <div className="auth-error" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <input
              className="session-input"
              id="subject"
              name="subject"
              type="text"
              placeholder="e.g. Mathematics"
              value={formData.subject}
              onChange={handleChange}
              minLength={2}
              maxLength={100}
              autoComplete="off"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="topic">Topic</label>
            <input
              className="session-input"
              id="topic"
              name="topic"
              type="text"
              placeholder="e.g. Differential Equations"
              value={formData.topic}
              onChange={handleChange}
              minLength={2}
              maxLength={200}
              autoComplete="off"
              required
              disabled={loading}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="studyDate">Study date</label>
              <input
                className="session-input"
                id="studyDate"
                name="studyDate"
                type="date"
                value={formData.studyDate}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="duration">Duration (minutes)</label>
              <input
                className="session-input"
                id="duration"
                name="duration"
                type="number"
                min="1"
                max="1440"
                step="1"
                value={formData.duration}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="reminderTime">Reminder time</label>
            <input
              className="session-input"
              id="reminderTime"
              name="reminderTime"
              type="time"
              value={formData.reminderTime}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="auth-submit modal-submit"
              disabled={loading}
            >
              <PlusCircle size={17} />
              {loading ? "Creating..." : "Create Session"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SessionForm;