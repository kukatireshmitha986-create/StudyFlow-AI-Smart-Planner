
import { useState } from "react";
import {
  Settings as SettingsIcon,
  Bell,
  Clock3,
  Target,
  Palette,
  ShieldCheck,
  Save,
  RotateCcw,
  CheckCircle2,
  Info,
  Minus,
  Plus,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./Settings.css";

const STORAGE_KEY = "studyflow_app_settings";

const defaultSettings = {
  dailyGoal: 4,
  defaultDuration: 60,
  reminderTime: "18:00",
  remindersEnabled: true,
  weeklySummary: true,
  studyTips: true,
  compactDashboard: false,
  showCompletedSessions: true,
};

const validDurations = [25, 30, 45, 60, 90, 120];

const normalizeSettings = (stored) => {
  const data = {
    ...defaultSettings,
    ...(stored && typeof stored === "object" && !Array.isArray(stored)
      ? stored
      : {}),
  };

  const dailyGoal = Number(data.dailyGoal);
  const defaultDuration = Number(data.defaultDuration);

  return {
    dailyGoal:
      Number.isInteger(dailyGoal) && dailyGoal >= 1 && dailyGoal <= 20
        ? dailyGoal
        : defaultSettings.dailyGoal,

    defaultDuration: validDurations.includes(defaultDuration)
      ? defaultDuration
      : defaultSettings.defaultDuration,

    reminderTime:
      typeof data.reminderTime === "string" &&
      /^([01]\d|2[0-3]):[0-5]\d$/.test(data.reminderTime)
        ? data.reminderTime
        : defaultSettings.reminderTime,

    remindersEnabled: data.remindersEnabled !== false,
    weeklySummary: data.weeklySummary !== false,
    studyTips: data.studyTips !== false,
    compactDashboard: data.compactDashboard === true,
    showCompletedSessions: data.showCompletedSessions !== false,
  };
};

const loadSettings = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    return stored
      ? normalizeSettings(JSON.parse(stored))
      : { ...defaultSettings };
  } catch (error) {
    console.error("Unable to load settings:", error);
    return { ...defaultSettings };
  }
};

const Toggle = ({ label, description, checked, onChange }) => (
  <label className="settings-toggle-row">
    <div className="settings-toggle-copy">
      <strong>{label}</strong>
      <span>{description}</span>
    </div>

    <input
      type="checkbox"
      checked={checked}
      onChange={(event) => onChange(event.target.checked)}
    />

    <span className="settings-toggle-slider" />
  </label>
);

const Settings = () => {
  const { user } = useAuth();

  const [settings, setSettings] = useState(loadSettings);
  const [saved, setSaved] = useState(false);
  const [storageError, setStorageError] = useState("");

  const updateSetting = (key, value) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));

    setSaved(false);
    setStorageError("");
  };

  const saveSettings = () => {
    try {
      const normalized = normalizeSettings(settings);

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(normalized)
      );

      setSettings(normalized);
      setSaved(true);
      setStorageError("");
    } catch (error) {
      console.error("Unable to save settings:", error);
      setSaved(false);
      setStorageError(
        "Unable to save your settings. Check your browser storage and try again."
      );
    }
  };

  const resetSettings = () => {
    const confirmed = window.confirm(
      "Reset all application preferences to their default values?"
    );

    if (!confirmed) return;

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(defaultSettings)
      );

      setSettings({ ...defaultSettings });
      setSaved(true);
      setStorageError("");
    } catch (error) {
      console.error("Unable to reset settings:", error);
      setSaved(false);
      setStorageError(
        "Unable to reset preferences. Please check your browser storage."
      );
    }
  };

  return (
    <div className="settings-page">
      <section className="settings-hero">
        <div className="settings-hero-content">
          <span className="settings-eyebrow">
            <SettingsIcon size={14} />
            PERSONALIZE YOUR EXPERIENCE
          </span>

          <h1>Settings & Preferences</h1>

          <p>
            Configure your study routine, reminders, and application
            preferences to make StudyFlow work the way you learn.
          </p>
        </div>

        <div className="settings-hero-icon">
          <SettingsIcon size={58} />
        </div>
      </section>

      <section className="settings-account-card">
        <div className="settings-account-avatar">
          {(user?.name || user?.username || "S")
            .charAt(0)
            .toUpperCase()}
        </div>

        <div className="settings-account-info">
          <span>YOUR ACCOUNT</span>
          <h2>{user?.name || user?.username || "StudyFlow Learner"}</h2>
          <p>{user?.email || "Account email unavailable"}</p>
        </div>

        <div className="settings-account-status">
          <ShieldCheck size={15} />
          Account protected
        </div>
      </section>

      <div className="settings-layout">
        <section className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-heading-icon purple">
              <Target size={19} />
            </div>

            <div>
              <h2>Study Preferences</h2>
              <p>Set your daily targets and default study duration.</p>
            </div>
          </div>

          <div className="settings-field">
            <div className="settings-field-label">
              <strong>Daily study session goal</strong>
              <span>
                How many sessions do you want to complete daily?
              </span>
            </div>

            <div className="settings-number-control">
              <button
                type="button"
                onClick={() =>
                  updateSetting(
                    "dailyGoal",
                    Math.max(1, settings.dailyGoal - 1)
                  )
                }
                disabled={settings.dailyGoal <= 1}
                aria-label="Decrease daily goal"
              >
                <Minus size={16} />
              </button>

              <strong>{settings.dailyGoal}</strong>

              <button
                type="button"
                onClick={() =>
                  updateSetting(
                    "dailyGoal",
                    Math.min(20, settings.dailyGoal + 1)
                  )
                }
                disabled={settings.dailyGoal >= 20}
                aria-label="Increase daily goal"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          <div className="settings-field">
            <div className="settings-field-label">
              <strong>Default session duration</strong>
              <span>
                Preferred duration when planning a new session.
              </span>
            </div>

            <select
              value={settings.defaultDuration}
              onChange={(event) =>
                updateSetting(
                  "defaultDuration",
                  Number(event.target.value)
                )
              }
              className="settings-select"
            >
              {validDurations.map((duration) => (
                <option key={duration} value={duration}>
                  {duration} minutes
                </option>
              ))}
            </select>
          </div>
        </section>

        <section className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-heading-icon orange">
              <Bell size={19} />
            </div>

            <div>
              <h2>Reminder Preferences</h2>
              <p>Choose which study reminders you want to see.</p>
            </div>
          </div>

          <Toggle
            label="Study reminders"
            description="Enable or disable study reminders in the application."
            checked={settings.remindersEnabled}
            onChange={(value) =>
              updateSetting("remindersEnabled", value)
            }
          />

          <div className="settings-field">
            <div className="settings-field-label">
              <strong>Preferred reminder time</strong>
              <span>Your preferred daily reminder time.</span>
            </div>

            <div className="settings-time-control">
              <Clock3 size={16} />

              <input
                type="time"
                value={settings.reminderTime}
                disabled={!settings.remindersEnabled}
                onChange={(event) =>
                  updateSetting("reminderTime", event.target.value)
                }
              />
            </div>
          </div>

          <Toggle
            label="Weekly study summary"
            description="Save your preference for weekly study summaries."
            checked={settings.weeklySummary}
            onChange={(value) =>
              updateSetting("weeklySummary", value)
            }
          />

          <Toggle
            label="Study tips"
            description="Save your preference for study tips and learning suggestions."
            checked={settings.studyTips}
            onChange={(value) =>
              updateSetting("studyTips", value)
            }
          />
        </section>

        <section className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-heading-icon blue">
              <Palette size={19} />
            </div>

            <div>
              <h2>Dashboard Preferences</h2>
              <p>Customize how information is displayed.</p>
            </div>
          </div>

          <Toggle
            label="Compact dashboard"
            description="Save your preference for a more compact dashboard."
            checked={settings.compactDashboard}
            onChange={(value) =>
              updateSetting("compactDashboard", value)
            }
          />

          <Toggle
            label="Show completed sessions"
            description="Choose whether completed sessions should remain visible."
            checked={settings.showCompletedSessions}
            onChange={(value) =>
              updateSetting("showCompletedSessions", value)
            }
          />

          <div className="settings-info-note">
            <Info size={17} />
            <p>
              Reminder preferences are connected to the notifications
              page. Weekly summaries, study tips, and dashboard display
              preferences are saved locally; their corresponding
              features are not yet fully connected.
            </p>
          </div>
        </section>

        <section className="settings-card settings-security-card">
          <div className="settings-card-heading">
            <div className="settings-heading-icon green">
              <ShieldCheck size={19} />
            </div>

            <div>
              <h2>Privacy & Security</h2>
              <p>
                Understand how your application preferences are stored.
              </p>
            </div>
          </div>

          <div className="settings-security-item">
            <ShieldCheck size={18} />
            <div>
              <strong>Authenticated account</strong>
              <span>
                Study sessions are accessed through your authenticated
                account.
              </span>
            </div>
          </div>

          <div className="settings-security-item">
            <CheckCircle2 size={18} />
            <div>
              <strong>Local preferences</strong>
              <span>
                Settings on this page are stored in this browser's
                local storage.
              </span>
            </div>
          </div>

          <div className="settings-security-item">
            <Info size={18} />
            <div>
              <strong>Notification limitations</strong>
              <span>
                Reminder preferences control in-app reminders. They do
                not currently send push notifications or emails.
              </span>
            </div>
          </div>
        </section>
      </div>

      {storageError && (
        <div className="settings-info-note" role="alert">
          <Info size={17} />
          <p>{storageError}</p>
        </div>
      )}

      <div className="settings-save-bar">
        <div className="settings-save-message" aria-live="polite">
          {saved ? (
            <>
              <CheckCircle2 size={17} />
              <span>Preferences saved successfully.</span>
            </>
          ) : (
            <span>
              Your changes are saved when you select Save Changes.
            </span>
          )}
        </div>

        <div className="settings-save-actions">
          <button
            type="button"
            className="settings-reset-button"
            onClick={resetSettings}
          >
            <RotateCcw size={15} />
            Reset
          </button>

          <button
            type="button"
            className="settings-save-button"
            onClick={saveSettings}
          >
            <Save size={16} />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
