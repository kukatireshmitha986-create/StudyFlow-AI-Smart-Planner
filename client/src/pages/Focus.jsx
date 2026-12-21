import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  Clock3,
  Target,
  Flame,
  Coffee,
  BookOpen,
  CheckCircle2,
  Settings2,
  X,
  Volume2,
  VolumeX,
} from "lucide-react";
import "./Focus.css";

const SETTINGS_KEY = "studyflow_focus_settings";
const HISTORY_KEY = "studyflow_focus_history";

const DEFAULT_SETTINGS = {
  focusMinutes: 25,
  shortBreakMinutes: 5,
  longBreakMinutes: 15,
  sessionsUntilLongBreak: 4,
  dailyGoal: 4,
};

const SETTINGS_LIMITS = {
  focusMinutes: [1, 180],
  shortBreakMinutes: [1, 60],
  longBreakMinutes: [1, 90],
  sessionsUntilLongBreak: [1, 10],
  dailyGoal: [1, 20],
};

const MODES = {
  focus: {
    label: "Focus Time",
    description: "Stay focused on one task. You've got this.",
    icon: BookOpen,
  },
  shortBreak: {
    label: "Short Break",
    description: "Take a breath and recharge your mind.",
    icon: Coffee,
  },
  longBreak: {
    label: "Long Break",
    description: "You've earned a longer rest. Relax.",
    icon: Coffee,
  },
};

const getLocalDate = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const readStorage = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

const formatTime = (seconds) => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds
  ).padStart(2, "0")}`;
};

const getTodaySessions = (history) =>
  history.filter((session) => session.date === getLocalDate());

const Focus = () => {
  const [settings, setSettings] = useState(() => {
    const saved = readStorage(SETTINGS_KEY, {});
    return { ...DEFAULT_SETTINGS, ...saved };
  });

  const [history, setHistory] = useState(() => {
    const saved = readStorage(HISTORY_KEY, []);
    return Array.isArray(saved) ? saved : [];
  });

  const [mode, setMode] = useState("focus");
  const [timeLeft, setTimeLeft] = useState(
    () => Number(settings.focusMinutes) * 60
  );
  const [isRunning, setIsRunning] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [completedCycles, setCompletedCycles] = useState(0);
  const [task, setTask] = useState("");
  const [activeTask, setActiveTask] = useState("");
  const [notification, setNotification] = useState("");

  const endTimeRef = useRef(null);
  const audioContextRef = useRef(null);
  const completionHandledRef = useRef(false);
  const soundEnabledRef = useRef(soundEnabled);
  const timerCompleteRef = useRef(() => {});

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  const todaySessions = useMemo(
    () => getTodaySessions(history),
    [history]
  );

  const todayFocusMinutes = todaySessions.reduce(
    (sum, session) => sum + Number(session.minutes || 0),
    0
  );

  const todayCompleted = todaySessions.length;

  const progress = useMemo(() => {
    const totalSeconds =
      Number(
        mode === "focus"
          ? settings.focusMinutes
          : mode === "shortBreak"
            ? settings.shortBreakMinutes
            : settings.longBreakMinutes
      ) * 60;

    if (!totalSeconds) return 0;

    return Math.min(
      100,
      Math.max(0, ((totalSeconds - timeLeft) / totalSeconds) * 100)
    );
  }, [mode, settings, timeLeft]);

  const remainingGoal = Math.max(0, settings.dailyGoal - todayCompleted);

  const playCompletionSound = useCallback(() => {
    if (!soundEnabledRef.current) return;

    try {
      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

      if (!AudioContextClass) return;

      const context = new AudioContextClass();
      audioContextRef.current = context;

      const oscillator = context.createOscillator();
      const gain = context.createGain();

      oscillator.connect(gain);
      gain.connect(context.destination);

      oscillator.frequency.value = 660;
      oscillator.type = "sine";

      gain.gain.setValueAtTime(0.15, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(
        0.001,
        context.currentTime + 0.8
      );

      oscillator.onended = () => {
        context.close().catch(() => {});
        if (audioContextRef.current === context) {
          audioContextRef.current = null;
        }
      };

      oscillator.start();
      oscillator.stop(context.currentTime + 0.8);
    } catch {
      // Audio is optional; the timer remains functional without it.
    }
  }, []);

  const getDuration = useCallback(
    (selectedMode, selectedSettings = settings) => {
      if (selectedMode === "focus") {
        return Number(selectedSettings.focusMinutes);
      }

      if (selectedMode === "shortBreak") {
        return Number(selectedSettings.shortBreakMinutes);
      }

      return Number(selectedSettings.longBreakMinutes);
    },
    [settings]
  );

  const handleTimerComplete = useCallback(() => {
    playCompletionSound();

    if (mode === "focus") {
      const completedSession = {
        id: `focus-${Date.now()}`,
        date: getLocalDate(),
        minutes: Number(settings.focusMinutes),
        task: activeTask || task.trim() || "Focused study session",
        completedAt: new Date().toISOString(),
      };

      setHistory((previous) => [...previous, completedSession]);

      const nextCycle = completedCycles + 1;
      setCompletedCycles(nextCycle);

      setNotification("Focus session completed! Great work.");

      const nextMode =
        nextCycle % Number(settings.sessionsUntilLongBreak) === 0
          ? "longBreak"
          : "shortBreak";

      setMode(nextMode);
      setTimeLeft(getDuration(nextMode) * 60);
      setActiveTask("");
    } else {
      setNotification("Break finished. Ready for another focus session?");
      setMode("focus");
      setTimeLeft(getDuration("focus") * 60);
    }
  }, [
    activeTask,
    completedCycles,
    getDuration,
    mode,
    playCompletionSound,
    settings,
    task,
  ]);

  useEffect(() => {
    timerCompleteRef.current = handleTimerComplete;
  }, [handleTimerComplete]);

  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      queueMicrotask(() => {
        setNotification("Unable to save timer settings in this browser.");
      });
    }
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    } catch {
      queueMicrotask(() => {
        setNotification("Unable to save focus history in this browser.");
      });
    }
  }, [history]);

  useEffect(() => {
    if (!isRunning) return undefined;

    const tick = () => {
      if (!endTimeRef.current) return;

      const remaining = Math.max(
        0,
        Math.ceil((endTimeRef.current - Date.now()) / 1000)
      );

      setTimeLeft(remaining);

      if (remaining <= 0 && !completionHandledRef.current) {
        completionHandledRef.current = true;
        endTimeRef.current = null;
        setIsRunning(false);
        timerCompleteRef.current();
      }
    };

    tick();

    const timer = window.setInterval(tick, 250);

    return () => window.clearInterval(timer);
  }, [isRunning]);

  useEffect(() => {
    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close().catch(() => {});
        audioContextRef.current = null;
      }
    };
  }, []);

  const switchMode = (nextMode) => {
    setIsRunning(false);
    endTimeRef.current = null;
    completionHandledRef.current = false;
    setMode(nextMode);
    setTimeLeft(getDuration(nextMode) * 60);
    setNotification("");
  };

  const startTimer = () => {
    if (timeLeft <= 0) {
      setTimeLeft(getDuration(mode) * 60);
    }

    if (mode === "focus") {
      setActiveTask(task.trim() || "Focused study session");
    }

    completionHandledRef.current = false;
    endTimeRef.current =
      Date.now() + Math.max(1, timeLeft) * 1000;

    setNotification("");
    setIsRunning(true);
  };

  const pauseTimer = () => {
    if (endTimeRef.current) {
      const remaining = Math.max(
        0,
        Math.ceil((endTimeRef.current - Date.now()) / 1000)
      );

      setTimeLeft(remaining);
    }

    endTimeRef.current = null;
    setIsRunning(false);
  };

  const resetTimer = () => {
    setIsRunning(false);
    endTimeRef.current = null;
    completionHandledRef.current = false;
    setTimeLeft(getDuration(mode) * 60);
    setNotification("");
  };

  const saveSettings = (event) => {
    event.preventDefault();

    const numericSettings = {};

    for (const [key, [minimum, maximum]] of Object.entries(
      SETTINGS_LIMITS
    )) {
      const value = Number(settings[key]);

      if (
        !Number.isInteger(value) ||
        value < minimum ||
        value > maximum
      ) {
        setNotification(
          `Please enter a valid ${key.replace(/([A-Z])/g, " $1")} value (${minimum}-${maximum}).`
        );
        return;
      }

      numericSettings[key] = value;
    }

    setSettings(numericSettings);
    setIsRunning(false);
    endTimeRef.current = null;
    completionHandledRef.current = false;
    setTimeLeft(getDuration(mode, numericSettings) * 60);
    setShowSettings(false);
    setNotification("Focus settings updated.");
  };

  const clearTodayHistory = () => {
    if (!window.confirm("Clear all focus sessions recorded today?")) {
      return;
    }

    setHistory((previous) =>
      previous.filter((session) => session.date !== getLocalDate())
    );

    setNotification("Today's focus history has been cleared.");
  };

  const ModeIcon = MODES[mode].icon;

  return (
    <div className="focus-page">
      <section className="focus-hero">
        <div className="focus-hero-content">
          <span className="focus-eyebrow">
            <Flame size={15} />
            DEEP WORK SPACE
          </span>

          <h1>Make time for what matters.</h1>

          <p>
            Focus on one task at a time. Take intentional breaks.
            Build a learning routine that lasts.
          </p>
        </div>

        <div className="focus-hero-icon">
          <Target size={58} strokeWidth={1.5} />
        </div>
      </section>

      <section className="focus-stats">
        <article className="focus-stat-card">
          <div className="focus-stat-icon purple">
            <CheckCircle2 size={21} />
          </div>
          <div>
            <span>Sessions today</span>
            <strong>{todayCompleted}</strong>
          </div>
        </article>

        <article className="focus-stat-card">
          <div className="focus-stat-icon blue">
            <Clock3 size={21} />
          </div>
          <div>
            <span>Focus time today</span>
            <strong>{todayFocusMinutes} min</strong>
          </div>
        </article>

        <article className="focus-stat-card">
          <div className="focus-stat-icon orange">
            <Target size={21} />
          </div>
          <div>
            <span>Daily goal remaining</span>
            <strong>{remainingGoal}</strong>
          </div>
        </article>
      </section>

      <section className="focus-workspace">
        <div className="focus-timer-panel">
          <div className="focus-panel-header">
            <div>
              <span className="focus-section-label">FOCUS TIMER</span>
              <h2>Your focus session</h2>
            </div>

            <button
              type="button"
              className="focus-settings-button"
              onClick={() => setShowSettings(true)}
              aria-label="Open timer settings"
            >
              <Settings2 size={19} />
            </button>
          </div>

          <div className="focus-mode-tabs">
            {Object.entries(MODES).map(([key, item]) => {
              const Icon = item.icon;

              return (
                <button
                  type="button"
                  key={key}
                  className={mode === key ? "active" : ""}
                  onClick={() => switchMode(key)}
                  disabled={isRunning}
                >
                  <Icon size={16} />
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className={`focus-timer-display ${mode}`}>
            <svg
              className="focus-progress-ring"
              viewBox="0 0 240 240"
              aria-hidden="true"
            >
              <circle
                className="focus-progress-track"
                cx="120"
                cy="120"
                r="105"
              />
              <circle
                className="focus-progress-value"
                cx="120"
                cy="120"
                r="105"
                style={{
                  strokeDasharray: `${2 * Math.PI * 105}`,
                  strokeDashoffset:
                    `${2 * Math.PI * 105 * (1 - progress / 100)}`,
                }}
              />
            </svg>

            <div className="focus-timer-content">
              <div className="focus-current-mode">
                <ModeIcon size={17} />
                {MODES[mode].label}
              </div>

              <strong>{formatTime(timeLeft)}</strong>

              <span>
                {isRunning ? "Stay in the zone" : MODES[mode].description}
              </span>
            </div>
          </div>

          {mode === "focus" && (
            <div className="focus-task-input">
              <label htmlFor="focus-task">What are you working on?</label>
              <input
                id="focus-task"
                type="text"
                placeholder="e.g. Practice SQL joins"
                value={task}
                onChange={(event) => setTask(event.target.value)}
                disabled={isRunning}
                maxLength={100}
              />
            </div>
          )}

          <div className="focus-timer-actions">
            {!isRunning ? (
              <button
                type="button"
                className="focus-start-button"
                onClick={startTimer}
              >
                <Play size={18} fill="currentColor" />
                Start Focus
              </button>
            ) : (
              <button
                type="button"
                className="focus-pause-button"
                onClick={pauseTimer}
              >
                <Pause size={18} fill="currentColor" />
                Pause
              </button>
            )}

            <button
              type="button"
              className="focus-reset-button"
              onClick={resetTimer}
              aria-label="Reset timer"
            >
              <RotateCcw size={18} />
            </button>

            <button
              type="button"
              className="focus-sound-button"
              onClick={() => setSoundEnabled((previous) => !previous)}
              aria-label={
                soundEnabled ? "Mute timer sound" : "Enable timer sound"
              }
            >
              {soundEnabled ? (
                <Volume2 size={18} />
              ) : (
                <VolumeX size={18} />
              )}
            </button>
          </div>

          {notification && (
            <div className="focus-notification" role="status">
              {notification}
            </div>
          )}
        </div>

        <aside className="focus-goal-panel">
          <div className="focus-goal-heading">
            <div>
              <span className="focus-section-label">DAILY TARGET</span>
              <h2>Your consistency</h2>
            </div>
            <Target size={22} />
          </div>

          <div className="focus-goal-progress">
            <div className="focus-goal-number">
              <strong>{todayCompleted}</strong>
              <span>of {settings.dailyGoal} sessions</span>
            </div>

            <div className="focus-goal-track">
              <div
                className="focus-goal-fill"
                style={{
                  width: `${Math.min(
                    100,
                    (todayCompleted / settings.dailyGoal) * 100
                  )}%`,
                }}
              />
            </div>

            <p>
              {remainingGoal === 0
                ? "Daily goal achieved. Amazing work!"
                : `${remainingGoal} more ${
                    remainingGoal === 1 ? "session" : "sessions"
                  } to reach your daily goal.`}
            </p>
          </div>

          <div className="focus-cycle-summary">
            <div className="focus-cycle-icon">
              <Flame size={21} />
            </div>
            <div>
              <strong>{completedCycles}</strong>
              <span>Focus cycles this visit</span>
            </div>
          </div>

          <div className="focus-session-history">
            <div className="focus-history-heading">
              <h3>Today's sessions</h3>
              <span>{todaySessions.length}</span>
            </div>

            {todaySessions.length === 0 ? (
              <div className="focus-history-empty">
                <BookOpen size={21} />
                <span>Your completed focus sessions will appear here.</span>
              </div>
            ) : (
              <div className="focus-history-list">
                {todaySessions
                  .slice()
                  .reverse()
                  .map((session) => (
                    <div className="focus-history-item" key={session.id}>
                      <div className="focus-history-check">
                        <CheckCircle2 size={17} />
                      </div>
                      <div>
                        <strong>{session.task}</strong>
                        <span>{session.minutes} minutes</span>
                      </div>
                    </div>
                  ))}
              </div>
            )}

            {todaySessions.length > 0 && (
              <button
                type="button"
                className="focus-clear-history"
                onClick={clearTodayHistory}
              >
                Clear today's history
              </button>
            )}
          </div>
        </aside>
      </section>

      <section className="focus-tips">
        <div className="focus-tips-icon">
          <Coffee size={21} />
        </div>
        <div>
          <strong>Remember to take breaks.</strong>
          <p>
            Short breaks help you recharge. Use them to stretch,
            hydrate, and rest your eyes before your next session.
          </p>
        </div>
      </section>

      {showSettings && (
        <div
          className="focus-modal-overlay"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setShowSettings(false);
            }
          }}
        >
          <div
            className="focus-settings-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="focus-settings-title"
          >
            <div className="focus-modal-header">
              <div>
                <span className="focus-section-label">PERSONALIZE</span>
                <h2 id="focus-settings-title">Timer settings</h2>
              </div>

              <button
                type="button"
                onClick={() => setShowSettings(false)}
                aria-label="Close settings"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={saveSettings}>
              <div className="focus-settings-grid">
                {[
                  ["focusMinutes", "Focus duration", "minutes"],
                  ["shortBreakMinutes", "Short break", "minutes"],
                  ["longBreakMinutes", "Long break", "minutes"],
                  [
                    "sessionsUntilLongBreak",
                    "Sessions before long break",
                    "sessions",
                  ],
                  ["dailyGoal", "Daily session goal", "sessions"],
                ].map(([key, label, unit]) => (
                  <div className="focus-settings-field" key={key}>
                    <label htmlFor={`setting-${key}`}>{label}</label>
                    <div className="focus-setting-input-wrap">
                      <input
                        id={`setting-${key}`}
                        type="number"
                        min={SETTINGS_LIMITS[key][0]}
                        max={SETTINGS_LIMITS[key][1]}
                        step="1"
                        value={settings[key]}
                        onChange={(event) =>
                          setSettings((previous) => ({
                            ...previous,
                            [key]: event.target.value,
                          }))
                        }
                        required
                      />
                      <span>{unit}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="focus-modal-actions">
                <button
                  type="button"
                  className="focus-cancel-button"
                  onClick={() => setShowSettings(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="focus-save-button"
                >
                  Save settings
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Focus;