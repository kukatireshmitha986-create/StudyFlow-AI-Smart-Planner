import { useState } from "react";
import { X, Save } from "lucide-react";
import api from "../services/api";

// Preserve date-only values without converting them to UTC.
const getDateValue = (dateValue) => {
  if (!dateValue) return "";

  if (typeof dateValue === "string") {
    const dateMatch = dateValue.match(/^\d{4}-\d{2}-\d{2}/);

    if (dateMatch) {
      return dateMatch[0];
    }
  }

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const EditSessionForm = ({ session, onClose, onSessionUpdated }) => {
  const [formData, setFormData] = useState({
    subject: session.subject || "",
    topic: session.topic || "",
    studyDate: getDateValue(session.studyDate),
    duration: session.duration || 60,
    reminderTime: session.reminderTime || "18:00",
    status: session.status || "Pending",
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

    if (duration > 1440) {
      setError("Duration cannot exceed 1440 minutes.");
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

    if (!["Pending", "Completed"].includes(formData.status)) {
      setError("Please select a valid session status.");
      return;
    }

    try {
      setLoading(true);

      await api.put(`/sessions/${session._id}`, {
        subject,
        topic,
        studyDate: formData.studyDate,
        duration,
        reminderTime: formData.reminderTime,
        status: formData.status,
      });

      await onSessionUpdated();
      onClose();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to update study session. Please try again."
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
        aria-labelledby="edit-session-title"
      >
        <div className="modal-header">
          <div>
            <span className="auth-eyebrow">UPDATE YOUR PLAN</span>
            <h2 id="edit-session-title">Edit Study Session</h2>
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
            <label htmlFor="edit-subject">Subject</label>
            <input
              className="session-input"
              id="edit-subject"
              name="subject"
              type="text"
              placeholder="e.g. Mathematics"
              value={formData.subject}
              onChange={handleChange}
              minLength={2}
              maxLength={100}
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="edit-topic">Topic</label>
            <input
              className="session-input"
              id="edit-topic"
              name="topic"
              type="text"
              placeholder="e.g. Differential Equations"
              value={formData.topic}
              onChange={handleChange}
              minLength={2}
              maxLength={200}
              required
              disabled={loading}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="edit-date">Study date</label>
              <input
                className="session-input"
                id="edit-date"
                name="studyDate"
                type="date"
                value={formData.studyDate}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="edit-duration">Duration (minutes)</label>
              <input
                className="session-input"
                id="edit-duration"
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

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="edit-reminder">Reminder time</label>
              <input
                className="session-input"
                id="edit-reminder"
                name="reminderTime"
                type="time"
                value={formData.reminderTime}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="edit-status">Status</label>
              <select
                className="session-input"
                id="edit-status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                required
                disabled={loading}
              >
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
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
              <Save size={17} />
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditSessionForm;