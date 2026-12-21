
import { useEffect, useMemo, useState } from "react";
import {
  Bell,
  Check,
  CheckCheck,
  Clock,
  CalendarDays,
  BookOpen,
  Trophy,
  Trash2,
  Filter,
  BellRing,
  Sparkles,
  Settings2,
} from "lucide-react";
import api from "../services/api";
import "./Notifications.css";

const STORAGE_KEY = "studyflow_notifications";
const REMINDER_KEY = "studyflow_reminders_enabled";
const SETTINGS_KEY = "studyflow_app_settings";

const initialNotifications = [
  {
    id: "welcome-notification",
    title: "Welcome to StudyFlow AI!",
    message:
      "Your learning journey starts here. Create a study plan and track your progress.",
    type: "general",
    createdAt: new Date().toISOString(),
    read: false,
  },
];

const getLocalDate = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const getDateKey = (value) => {
  if (!value) return "";

  const text = String(value);

  if (/^\d{4}-\d{2}-\d{2}/.test(text)) {
    return text.slice(0, 10);
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const formatStudyDate = (value) => {
  const dateKey = getDateKey(value);

  if (!dateKey) return "your scheduled date";

  const [year, month, day] = dateKey.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const loadNotifications = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

    return Array.isArray(saved) ? saved : initialNotifications;
  } catch {
    return initialNotifications;
  }
};

const loadReminderPreference = () => {
  try {
    const standalonePreference = localStorage.getItem(REMINDER_KEY);

    if (standalonePreference !== null) {
      return standalonePreference === "true";
    }

    const settings = JSON.parse(
      localStorage.getItem(SETTINGS_KEY) || "{}"
    );

    return settings.remindersEnabled !== false;
  } catch {
    return true;
  }
};

const Notifications = () => {
  const [notifications, setNotifications] = useState(loadNotifications);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [remindersEnabled, setRemindersEnabled] = useState(
    loadReminderPreference
  );

  // Persist notification changes.
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(notifications)
      );
    } catch (storageError) {
      console.error(
        "Unable to save notifications in this browser:",
        storageError
      );
    }
  }, [notifications]);

  // Keep the notification reminder preference synchronized
  // with the main StudyFlow settings.
  useEffect(() => {
    const syncPreference = () => {
      setRemindersEnabled(loadReminderPreference());
    };

    window.addEventListener("storage", syncPreference);

    return () => {
      window.removeEventListener("storage", syncPreference);
    };
  }, []);

  // Load study reminders from saved sessions.
  useEffect(() => {
    let cancelled = false;

    const loadStudyReminders = async () => {
      try {
        setError("");

        const response = await api.get("/sessions");

        if (cancelled) return;

        const sessions = Array.isArray(response.data?.sessions)
          ? response.data.sessions
          : [];

        const today = getLocalDate();

        const reminderNotifications = remindersEnabled
          ? sessions
              .filter((session) => {
                const status = String(session.status || "").toLowerCase();
                const studyDate = getDateKey(session.studyDate);

                return (
                  status !== "completed" &&
                  studyDate &&
                  studyDate >= today
                );
              })
              .map((session) => {
                const dateLabel = formatStudyDate(session.studyDate);

                return {
                  id: `session-${session._id}`,
                  title: `Upcoming study session: ${
                    session.subject || "Study session"
                  }`,
                  message: `${
                    session.topic || "Your planned topic"
                  } is scheduled for ${dateLabel} at ${
                    session.reminderTime || "your scheduled time"
                  }.`,
                  type: "study",
                  createdAt:
                    session.updatedAt ||
                    session.createdAt ||
                    session.studyDate,
                  read: false,
                };
              })
          : [];

        setNotifications((previous) => {
          const manualNotifications = previous.filter(
            (item) => !String(item.id).startsWith("session-")
          );

          const previousSessionItems = new Map(
            previous
              .filter((item) =>
                String(item.id).startsWith("session-")
              )
              .map((item) => [item.id, item])
          );

          const refreshed = reminderNotifications.map((item) => {
            const old = previousSessionItems.get(item.id);

            return old
              ? {
                  ...item,
                  read: old.read === true,
                }
              : item;
          });

          return [...manualNotifications, ...refreshed].sort(
            (a, b) =>
              new Date(b.createdAt).getTime() -
              new Date(a.createdAt).getTime()
          );
        });
      } catch (requestError) {
        if (!cancelled) {
          setError(
            requestError.response?.data?.message ||
              requestError.message ||
              "Unable to load study reminders."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadStudyReminders();

    return () => {
      cancelled = true;
    };
  }, [remindersEnabled]);

  const unreadCount = notifications.filter(
    (item) => !item.read
  ).length;

  const filteredNotifications = useMemo(() => {
    if (filter === "Unread") {
      return notifications.filter((item) => !item.read);
    }

    if (filter === "Read") {
      return notifications.filter((item) => item.read);
    }

    return notifications;
  }, [notifications, filter]);

  const markAsRead = (id) => {
    setNotifications((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, read: true } : item
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((item) => ({
        ...item,
        read: true,
      }))
    );
  };

  const deleteNotification = (id) => {
    setNotifications((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  const clearReadNotifications = () => {
    setNotifications((previous) =>
      previous.filter((item) => !item.read)
    );
  };

  const toggleReminders = () => {
    const next = !remindersEnabled;

    setRemindersEnabled(next);

    try {
      localStorage.setItem(REMINDER_KEY, String(next));

      const existingSettings = JSON.parse(
        localStorage.getItem(SETTINGS_KEY) || "{}"
      );

      localStorage.setItem(
        SETTINGS_KEY,
        JSON.stringify({
          ...existingSettings,
          remindersEnabled: next,
        })
      );
    } catch {
      setError("Unable to save your reminder preference.");
      setRemindersEnabled(!next);
    }
  };

  const formatTime = (value) => {
    if (!value) return "Recently";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return "Recently";
    }

    return date.toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      hour: "numeric",
      minute: "2-digit",
    });
  };

  const getIcon = (type) => {
    switch (type) {
      case "study":
        return <BookOpen size={19} />;
      case "achievement":
        return <Trophy size={19} />;
      case "reminder":
        return <Clock size={19} />;
      default:
        return <Sparkles size={19} />;
    }
  };

  return (
    <div className="notifications-page">
      <section className="notifications-hero">
        <div className="notifications-hero-content">
          <span className="notifications-eyebrow">
            <BellRing size={15} />
            YOUR ACTIVITY CENTER
          </span>

          <h1>Stay on top of your learning.</h1>

          <p>
            Keep track of upcoming study sessions and important
            updates throughout your learning journey.
          </p>
        </div>

        <div className="notifications-hero-icon">
          <Bell size={57} strokeWidth={1.5} />

          {unreadCount > 0 && (
            <span className="notifications-hero-count">
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          )}
        </div>
      </section>

      <section className="notifications-overview">
        <div className="notification-overview-card">
          <div className="notification-overview-icon purple">
            <Bell size={20} />
          </div>

          <div>
            <span>Total notifications</span>
            <strong>{notifications.length}</strong>
          </div>
        </div>

        <div className="notification-overview-card">
          <div className="notification-overview-icon orange">
            <BellRing size={20} />
          </div>

          <div>
            <span>Unread notifications</span>
            <strong>{unreadCount}</strong>
          </div>
        </div>

        <div className="notification-overview-card">
          <div className="notification-overview-icon green">
            <CheckCheck size={20} />
          </div>

          <div>
            <span>Read notifications</span>
            <strong>{notifications.length - unreadCount}</strong>
          </div>
        </div>
      </section>

      <section className="notifications-panel">
        <div className="notifications-panel-header">
          <div>
            <h2>Notifications</h2>
            <p>Your study reminders and account updates.</p>
          </div>

          <div className="notifications-header-actions">
            <button
              className="notification-action-button"
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
            >
              <CheckCheck size={15} />
              Mark all read
            </button>

            <button
              className="notification-action-button clear"
              onClick={clearReadNotifications}
              disabled={!notifications.some((item) => item.read)}
            >
              <Trash2 size={15} />
              Clear read
            </button>
          </div>
        </div>

        <div className="notifications-toolbar">
          <div className="notifications-filter-label">
            <Filter size={15} />
            Filter
          </div>

          <div className="notifications-filter-tabs">
            {["All", "Unread", "Read"].map((item) => (
              <button
                key={item}
                className={filter === item ? "active" : ""}
                onClick={() => setFilter(item)}
              >
                {item}

                {item === "Unread" && unreadCount > 0 && (
                  <span>{unreadCount}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div className="notifications-error" role="alert">
            {error}
          </div>
        )}

        {loading ? (
          <div className="notifications-loading">
            <div className="notification-spinner" />
            <span>Loading your notifications...</span>
          </div>
        ) : filteredNotifications.length === 0 ? (
          <div className="notifications-empty">
            <div className="notifications-empty-icon">
              <Bell size={29} />
            </div>

            <h3>
              {filter === "Unread"
                ? "You're all caught up!"
                : filter === "Read"
                  ? "No read notifications"
                  : "No notifications yet"}
            </h3>

            <p>
              {filter === "Unread"
                ? "There are no unread updates at the moment."
                : "Your study reminders and updates will appear here."}
            </p>
          </div>
        ) : (
          <div className="notifications-list">
            {filteredNotifications.map((notification) => (
              <article
                key={notification.id}
                className={`notification-item ${
                  notification.read ? "read" : "unread"
                }`}
              >
                <div
                  className={`notification-item-icon ${notification.type}`}
                >
                  {getIcon(notification.type)}
                </div>

                <div className="notification-item-content">
                  <div className="notification-item-heading">
                    <h3>{notification.title}</h3>

                    {!notification.read && (
                      <span className="notification-unread-dot" />
                    )}
                  </div>

                  <p>{notification.message}</p>

                  <span className="notification-time">
                    <Clock size={12} />
                    {formatTime(notification.createdAt)}
                  </span>
                </div>

                <div className="notification-item-actions">
                  {!notification.read && (
                    <button
                      title="Mark as read"
                      aria-label="Mark as read"
                      onClick={() => markAsRead(notification.id)}
                    >
                      <Check size={16} />
                    </button>
                  )}

                  <button
                    title="Delete notification"
                    aria-label="Delete notification"
                    onClick={() =>
                      deleteNotification(notification.id)
                    }
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="notification-preferences">
        <div className="notification-preferences-icon">
          <Settings2 size={21} />
        </div>

        <div className="notification-preferences-content">
          <h3>Study reminder preferences</h3>

          <p>
            {remindersEnabled
              ? "Upcoming study session reminders are visible in your notification center."
              : "Study session reminders are currently hidden. You can enable them anytime."}
          </p>
        </div>

        <button
          type="button"
          className={`notification-toggle ${
            remindersEnabled ? "enabled" : ""
          }`}
          onClick={toggleReminders}
          role="switch"
          aria-checked={remindersEnabled}
          aria-label="Toggle study reminders"
        >
          <span />
        </button>
      </section>

      <div className="notifications-note">
        <CalendarDays size={17} />

        <span>
          Study reminders are generated from your saved sessions.
          This page does not send browser push notifications or
          email alerts.
        </span>
      </div>
    </div>
  );
};

export default Notifications;
