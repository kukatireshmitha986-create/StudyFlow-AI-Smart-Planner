
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  UserRound,
  Mail,
  ShieldCheck,
  GraduationCap,
  CalendarDays,
  BookOpen,
  Brain,
  Sparkles,
  BadgeCheck,
  Pencil,
  Save,
  X,
  LoaderCircle,
  CheckCircle2,
} from "lucide-react";
import "./Profile.css";

const Profile = () => {
  const { user, updateProfile } = useAuth();

  const name = user?.name || user?.fullName || "Student";
  const email = user?.email || "Email not available";

  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState(name);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  const joinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

  const startEditing = () => {
    setEditName(name);
    setError("");
    setSuccess("");
    setEditing(true);
  };

  const cancelEditing = () => {
    setEditName(name);
    setError("");
    setEditing(false);
  };

  const handleSave = async (event) => {
    event.preventDefault();

    const trimmedName = editName.trim();

    if (trimmedName.length < 2 || trimmedName.length > 50) {
      setError("Name must contain 2 to 50 characters.");
      return;
    }

    if (trimmedName === name) {
      setEditing(false);
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      await updateProfile(trimmedName);

      setEditing(false);
      setSuccess("Your profile was updated successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Unable to update your profile."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="profile-page">
      <section className="profile-hero">
        <div className="profile-hero-content">
          <span className="profile-eyebrow">
            <Sparkles size={14} />
            YOUR PERSONAL SPACE
          </span>

          <h1>My Profile</h1>

          <p>
            Your learning identity, account information, and personal
            StudyFlow space.
          </p>
        </div>

        <div className="profile-hero-decoration">
          <UserRound size={68} strokeWidth={1.2} />
        </div>
      </section>

      <section className="profile-main-card">
        <div className="profile-avatar-section">
          <div className="profile-avatar">
            {initials || "S"}
          </div>

          <div className="profile-identity">
            <span className="profile-member-label">
              <BadgeCheck size={14} />
              STUDYFLOW MEMBER
            </span>

            <h2>{name}</h2>
            <p>{email}</p>
          </div>
        </div>

        <div className="profile-account-actions">
          <div className="profile-account-status">
            <span className="profile-status-dot" />
            Account active
          </div>

          {!editing && (
            <button
              type="button"
              className="profile-edit-button"
              onClick={startEditing}
            >
              <Pencil size={16} />
              Edit Profile
            </button>
          )}
        </div>
      </section>

      {success && (
        <div className="profile-feedback profile-success">
          <CheckCircle2 size={18} />
          {success}
        </div>
      )}

      {editing && (
        <section className="profile-edit-panel">
          <div className="profile-panel-heading">
            <div className="profile-panel-icon">
              <Pencil size={19} />
            </div>

            <div>
              <h2>Edit your profile</h2>
              <p>Update the name displayed in your StudyFlow account.</p>
            </div>
          </div>

          <form onSubmit={handleSave}>
            <label className="profile-edit-label" htmlFor="profile-name">
              Full name
            </label>

            <input
              id="profile-name"
              className="profile-edit-input"
              type="text"
              value={editName}
              onChange={(event) => setEditName(event.target.value)}
              minLength={2}
              maxLength={50}
              required
              autoFocus
            />

            <p className="profile-edit-hint">
              Your registered email address cannot be changed here.
            </p>

            {error && (
              <div className="profile-feedback profile-error">
                {error}
              </div>
            )}

            <div className="profile-edit-actions">
              <button
                type="button"
                className="profile-cancel-button"
                onClick={cancelEditing}
                disabled={saving}
              >
                <X size={16} />
                Cancel
              </button>

              <button
                type="submit"
                className="profile-save-button"
                disabled={saving}
              >
                {saving ? (
                  <>
                    <LoaderCircle size={16} className="profile-spinner" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save size={16} />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </form>
        </section>
      )}

      <div className="profile-content-grid">
        <section className="profile-panel">
          <div className="profile-panel-heading">
            <div className="profile-panel-icon">
              <UserRound size={19} />
            </div>

            <div>
              <h2>Personal information</h2>
              <p>Your registered account details.</p>
            </div>
          </div>

          <div className="profile-information-list">
            <div className="profile-information-item">
              <div className="profile-information-icon">
                <UserRound size={17} />
              </div>
              <div>
                <span>Full name</span>
                <strong>{name}</strong>
              </div>
            </div>

            <div className="profile-information-item">
              <div className="profile-information-icon">
                <Mail size={17} />
              </div>
              <div>
                <span>Email address</span>
                <strong>{email}</strong>
              </div>
            </div>

            <div className="profile-information-item">
              <div className="profile-information-icon">
                <CalendarDays size={17} />
              </div>
              <div>
                <span>Member since</span>
                <strong>{joinedDate || "Date not available"}</strong>
              </div>
            </div>

            <div className="profile-information-item">
              <div className="profile-information-icon">
                <ShieldCheck size={17} />
              </div>
              <div>
                <span>Account security</span>
                <strong>JWT authenticated</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="profile-panel profile-learning-panel">
          <div className="profile-panel-heading">
            <div className="profile-panel-icon">
              <GraduationCap size={20} />
            </div>

            <div>
              <h2>Learning identity</h2>
              <p>Your space for continuous improvement.</p>
            </div>
          </div>

          <div className="profile-learning-card">
            <div className="profile-learning-card-icon">
              <Brain size={25} />
            </div>
            <div>
              <span>YOUR ROLE</span>
              <h3>Active Learner</h3>
              <p>Building knowledge through consistent study.</p>
            </div>
          </div>

          <div className="profile-learning-card">
            <div className="profile-learning-card-icon secondary">
              <BookOpen size={24} />
            </div>
            <div>
              <span>YOUR LEARNING SPACE</span>
              <h3>StudyFlow AI</h3>
              <p>Plan, organize, and understand your study progress.</p>
            </div>
          </div>

          <div className="profile-learning-card">
            <div className="profile-learning-card-icon tertiary">
              <Sparkles size={23} />
            </div>
            <div>
              <span>YOUR NEXT STEP</span>
              <h3>Stay consistent</h3>
              <p>Keep creating and completing your study sessions.</p>
            </div>
          </div>
        </section>
      </div>

      <section className="profile-security-note">
        <div className="profile-security-icon">
          <ShieldCheck size={22} />
        </div>
        <div>
          <h3>Your account is protected</h3>
          <p>
            StudyFlow uses authenticated API requests to protect your
            personal study information. Your profile details are displayed
            from your current authenticated account.
          </p>
        </div>
      </section>

      <footer className="profile-footer">
        <span>StudyFlow AI</span>
        <span>Keep learning. Keep growing.</span>
      </footer>
    </main>
  );
};

export default Profile;
