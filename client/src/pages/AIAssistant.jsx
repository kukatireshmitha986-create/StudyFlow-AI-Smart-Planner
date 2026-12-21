
import { useEffect, useRef, useState } from "react";
import {
  Activity,
  ArrowRight,
  BookOpen,
  Bot,
  Brain,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Lightbulb,
  LoaderCircle,
  MessageCircle,
  Send,
  Sparkles,
  Target,
  Trash2,
  TrendingUp,
  UserRound,
} from "lucide-react";
import api from "../services/api";
import "./AIAssistant.css";

const QUICK_PROMPTS = [
  {
    icon: CalendarDays,
    label: "Plan my study day",
    prompt: "Help me plan my study day.",
  },
  {
    icon: TrendingUp,
    label: "Analyze my progress",
    prompt: "Analyze my study progress.",
  },
  {
    icon: Target,
    label: "Improve consistency",
    prompt: "How can I improve my study consistency?",
  },
  {
    icon: BookOpen,
    label: "Review pending work",
    prompt: "Help me manage my pending study sessions.",
  },
];

const makeMessage = (text, sender) => ({
  id: `${Date.now()}-${Math.random()}`,
  text,
  sender,
  time: new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  }),
});

const getAssistantResponse = (question, sessions, analytics) => {
  const query = question.toLowerCase();
  const overview = analytics?.overview || {};

  const completed = sessions.filter(
    (session) => session.status === "Completed"
  );

  const pending = sessions.filter(
    (session) => session.status === "Pending"
  );

  const completionRate =
    overview.completionRate ??
    (sessions.length
      ? Math.round((completed.length / sessions.length) * 100)
      : 0);

  const totalMinutes =
    overview.completedPlannedMinutes ??
    completed.reduce(
      (sum, session) => sum + Number(session.duration || 0),
      0
    );

  const formatMinutes = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const remaining = minutes % 60;

    if (hours && remaining) return `${hours} hours ${remaining} minutes`;
    if (hours) return `${hours} hours`;
    return `${remaining} minutes`;
  };

  if (
    query.includes("hello") ||
    query.includes("hi") ||
    query.includes("hey")
  ) {
    return "Hello! I'm your StudyFlow study companion. I can help you understand your study activity, organize pending sessions, and build a more consistent routine. What would you like to work on?";
  }

  if (
    query.includes("plan") ||
    query.includes("schedule") ||
    query.includes("today")
  ) {
    if (!sessions.length) {
      return "You haven't created any study sessions yet. Start by adding your subjects, topics, study dates, and durations in Study Planner. Once you have sessions, I can help you organize them.";
    }

    const today = new Date();
    const todayKey = `${today.getFullYear()}-${String(
      today.getMonth() + 1
    ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

    const todaySessions = sessions.filter((session) => {
      const date = new Date(session.studyDate);
      const key = `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

      return key === todayKey;
    });

    if (!todaySessions.length) {
      return "You have no study sessions scheduled for today. Consider adding one focused session for your highest-priority subject. Start with 25–45 minutes, take a short break, and review what you learned.";
    }

    const plannedMinutes = todaySessions.reduce(
      (sum, session) => sum + Number(session.duration || 0),
      0
    );

    const details = todaySessions
      .sort((a, b) =>
        String(a.reminderTime || "").localeCompare(
          String(b.reminderTime || "")
        )
      )
      .map(
        (session, index) =>
          `${index + 1}. ${session.subject} — ${session.topic}, ${session.duration} minutes, at ${session.reminderTime || "no reminder set"} (${session.status})`
      )
      .join("\n");

    return `Here is your study schedule for today:\n\n${details}\n\nTotal planned time: ${formatMinutes(plannedMinutes)}.\n\nSuggestion: Complete one session at a time. Take a short break between longer sessions and mark each finished session as Completed in your planner.`;
  }

  if (
    query.includes("progress") ||
    query.includes("performance") ||
    query.includes("analy")
  ) {
    if (!sessions.length) {
      return "There isn't enough study activity to analyze yet. Create your first study sessions and update their status as you complete them. Your analytics will become more useful as you build a study history.";
    }

    return `Here is your current study snapshot:\n\n• Total sessions: ${overview.totalSessions ?? sessions.length}\n• Completed sessions: ${completed.length}\n• Pending sessions: ${pending.length}\n• Completion rate: ${completionRate}%\n• Completed study time: ${formatMinutes(totalMinutes)}\n\n${
      completionRate >= 80
        ? "Excellent consistency! Keep following your routine while maintaining enough rest."
        : completionRate >= 60
          ? "You're making progress. Try completing pending sessions before adding too many new ones."
          : "Focus on completing smaller, manageable sessions. A consistent routine is more valuable than an overloaded schedule."
    }`;
  }

  if (
    query.includes("consistent") ||
    query.includes("consistency") ||
    query.includes("habit") ||
    query.includes("motivat")
  ) {
    return `Here are practical ways to improve your study consistency:\n\n1. Set a realistic daily study target.\n2. Study at a similar time each day.\n3. Break large topics into smaller tasks.\n4. Use 25–45 minute focused study blocks.\n5. Record completed sessions in StudyFlow.\n6. Review your weekly completion rate.\n\nYour current completion rate is ${completionRate}%. ${
      completionRate < 60
        ? "Start with one or two manageable sessions each day."
        : "Build on your existing progress without overloading your schedule."
    }`;
  }

  if (
    query.includes("pending") ||
    query.includes("unfinished") ||
    query.includes("incomplete")
  ) {
    if (!pending.length) {
      return "Great! You currently have no pending sessions in your session data. Keep planning realistic workloads and update your session statuses regularly.";
    }

    const pendingList = pending
      .slice(0, 8)
      .map(
        (session, index) =>
          `${index + 1}. ${session.subject} — ${session.topic} (${session.duration} minutes)`
      )
      .join("\n");

    return `You currently have ${pending.length} pending sessions:\n\n${pendingList}\n\nMy suggestion:\n\n• Start with the earliest scheduled session.\n• Prioritize topics that need more attention.\n• Split long sessions into shorter study blocks.\n• Mark each session Completed when you finish it.\n\nAvoid adding more work until you have a manageable plan.`;
  }

  if (
    query.includes("weak") ||
    query.includes("improve") ||
    query.includes("subject")
  ) {
    const subjects = analytics?.subjectAnalytics || [];

    if (!subjects.length) {
      return "I need more completed and pending study sessions to identify subject-level patterns. Add sessions for your subjects and keep their statuses updated.";
    }

    const sorted = [...subjects].sort(
      (a, b) => a.completionRate - b.completionRate
    );

    const details = sorted
      .slice(0, 5)
      .map(
        (subject, index) =>
          `${index + 1}. ${subject.subject}: ${subject.completionRate}% completion (${subject.completedSessions} completed, ${subject.pendingSessions} pending)`
      )
      .join("\n");

    return `Your subject-wise completion overview:\n\n${details}\n\nConsider prioritizing subjects with lower completion rates and pending work. Remember that a low completion rate is a signal to review your schedule, not a measure of your ability.`;
  }

  if (
    query.includes("time") ||
    query.includes("hour") ||
    query.includes("duration")
  ) {
    return `Your completed planned study time is ${formatMinutes(totalMinutes)} across ${completed.length} completed sessions.\n\nFor better time management:\n\n• Estimate task duration before starting.\n• Schedule short breaks between sessions.\n• Keep difficult subjects in your most focused hours.\n• Review whether your planned durations are realistic.\n\nUse the Study Planner to adjust your schedule.`;
  }

  if (
    query.includes("tip") ||
    query.includes("advice") ||
    query.includes("suggestion")
  ) {
    return `Here are five practical study tips:\n\n1. Use active recall instead of only rereading notes.\n2. Review important topics at spaced intervals.\n3. Solve practice questions after learning a concept.\n4. Track completed work rather than only study hours.\n5. Keep a weekly review session to identify gaps.\n\nYou can also use Notes, Revision, and Quizzes in StudyFlow to support your learning.`;
  }

  return `I can help with your study schedule, session progress, pending work, consistency, subject performance, and time management.\n\nTry asking:\n\n• "Plan my study day"\n• "Analyze my study progress"\n• "Show my pending sessions"\n• "How can I improve consistency?"\n• "Which subjects need more attention?"\n\nI use your available StudyFlow session and analytics data where relevant.`;
};

const AIAssistant = () => {
  const [sessions, setSessions] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loadingData, setLoadingData] = useState(true);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const [messages, setMessages] = useState([
    makeMessage(
      "Hello! I'm your StudyFlow study companion. I can help you plan your study day, understand your progress, and improve your study routine. Choose a suggestion below or ask me a question.",
      "assistant"
    ),
  ]);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const fetchStudyData = async () => {
      setLoadingData(true);
      setError("");

      try {
        const [sessionResponse, analyticsResponse] = await Promise.all([
          api.get("/sessions"),
          api.get("/ai/analytics"),
        ]);

        setSessions(
          Array.isArray(sessionResponse.data?.sessions)
            ? sessionResponse.data.sessions
            : Array.isArray(sessionResponse.data)
              ? sessionResponse.data
              : []
        );

        setAnalytics(analyticsResponse.data?.analytics || null);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            err.message ||
            "Unable to load your study data."
        );
      } finally {
        setLoadingData(false);
      }
    };

    fetchStudyData();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, sending]);

  const sendMessage = (text = input) => {
    const question = text.trim();

    if (!question || sending) return;

    setInput("");
    setSending(true);
    setError("");

    setMessages((previous) => [
      ...previous,
      makeMessage(question, "user"),
    ]);

    const response = getAssistantResponse(
      question,
      sessions,
      analytics
    );

    setMessages((previous) => [
      ...previous,
      makeMessage(response, "assistant"),
    ]);

    setSending(false);
    inputRef.current?.focus();
  };

  const clearConversation = () => {
    if (!window.confirm("Clear this conversation and start again?")) {
      return;
    }

    setMessages([
      makeMessage(
        "Conversation cleared! I'm ready to help you plan and improve your learning routine.",
        "assistant"
      ),
    ]);
  };

  const completedSessions = sessions.filter(
    (session) => session.status === "Completed"
  ).length;

  const pendingSessions = sessions.filter(
    (session) => session.status === "Pending"
  ).length;

  const completionRate =
    analytics?.overview?.completionRate ??
    (sessions.length
      ? Math.round((completedSessions / sessions.length) * 100)
      : 0);

  return (
    <div className="ai-assistant-page">
      <section className="assistant-hero">
        <div className="assistant-hero-content">
          <span className="assistant-eyebrow">
            <Sparkles size={15} />
            YOUR PERSONAL STUDY COMPANION
          </span>

          <h1>Let's make your learning more effective.</h1>

          <p>
            Get study guidance, review your progress, and turn
            your learning goals into manageable actions.
          </p>

          <div className="assistant-hero-status">
            <span className="assistant-online-dot" />
            Study companion ready
          </div>
        </div>

        <div className="assistant-hero-art">
          <div className="assistant-orbit assistant-orbit-one" />
          <div className="assistant-orbit assistant-orbit-two" />

          <div className="assistant-hero-icon">
            <Bot size={65} />
          </div>

          <div className="assistant-sparkle sparkle-one">
            <Sparkles size={18} />
          </div>

          <div className="assistant-sparkle sparkle-two">
            <Brain size={20} />
          </div>
        </div>
      </section>

      {error && (
        <div className="assistant-error">
          <Activity size={17} />
          <span>
            {error} Some guidance is still available, but personalized
            insights may be limited.
          </span>
        </div>
      )}

      <section className="assistant-workspace">
        <aside className="assistant-sidebar">
          <div className="assistant-sidebar-heading">
            <span className="assistant-section-label">
              YOUR STUDY SNAPSHOT
            </span>
            <Activity size={17} />
          </div>

          {loadingData ? (
            <div className="assistant-loading">
              <LoaderCircle size={19} />
              <span>Loading study data...</span>
            </div>
          ) : (
            <>
              <div className="assistant-data-card">
                <div className="assistant-data-icon purple">
                  <BookOpen size={19} />
                </div>
                <div>
                  <strong>{sessions.length}</strong>
                  <span>Total sessions</span>
                </div>
              </div>

              <div className="assistant-data-card">
                <div className="assistant-data-icon green">
                  <CheckCircle2 size={19} />
                </div>
                <div>
                  <strong>{completedSessions}</strong>
                  <span>Completed sessions</span>
                </div>
              </div>

              <div className="assistant-data-card">
                <div className="assistant-data-icon orange">
                  <Clock3 size={19} />
                </div>
                <div>
                  <strong>{pendingSessions}</strong>
                  <span>Pending sessions</span>
                </div>
              </div>

              <div className="assistant-progress-card">
                <div className="assistant-progress-heading">
                  <span>Completion rate</span>
                  <strong>{completionRate}%</strong>
                </div>

                <div className="assistant-progress-track">
                  <div
                    className="assistant-progress-fill"
                    style={{
                      width: `${Math.min(100, Math.max(0, completionRate))}%`,
                    }}
                  />
                </div>

                <small>Based on your study sessions</small>
              </div>
            </>
          )}

          <div className="assistant-sidebar-tip">
            <Lightbulb size={19} />
            <strong>Study tip</strong>
            <p>
              Focus on one learning objective at a time.
              Consistent progress builds lasting understanding.
            </p>
          </div>
        </aside>

        <section className="assistant-chat-panel">
          <div className="assistant-chat-header">
            <div className="assistant-chat-profile">
              <div className="assistant-avatar">
                <Bot size={23} />
              </div>

              <div>
                <h2>StudyFlow Companion</h2>
                <span>
                  <span className="assistant-online-dot" />
                  Available for study guidance
                </span>
              </div>
            </div>

            <button
              type="button"
              className="assistant-clear-button"
              onClick={clearConversation}
              title="Clear conversation"
              aria-label="Clear conversation"
            >
              <Trash2 size={17} />
            </button>
          </div>

          <div className="assistant-chat-messages">
            <div className="assistant-date-divider">
              <span>YOUR STUDY SESSION</span>
            </div>

            {messages.map((message) => (
              <div
                className={`assistant-message-row ${
                  message.sender === "user" ? "user-message-row" : ""
                }`}
                key={message.id}
              >
                <div
                  className={`assistant-message-avatar ${
                    message.sender === "user" ? "user-avatar" : ""
                  }`}
                >
                  {message.sender === "user" ? (
                    <UserRound size={17} />
                  ) : (
                    <Bot size={18} />
                  )}
                </div>

                <div className="assistant-message-content">
                  <div className="assistant-message-name">
                    {message.sender === "user"
                      ? "You"
                      : "StudyFlow Companion"}
                    <span>{message.time}</span>
                  </div>

                  <div className="assistant-message-bubble">
                    {message.text}
                  </div>
                </div>
              </div>
            ))}

            {sending && (
              <div className="assistant-typing">
                <LoaderCircle size={16} />
                Preparing your guidance...
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <div className="assistant-quick-prompts">
            <div className="assistant-quick-heading">
              <Sparkles size={14} />
              Try asking
            </div>

            <div className="assistant-quick-grid">
              {QUICK_PROMPTS.map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    type="button"
                    key={item.label}
                    className="assistant-quick-button"
                    disabled={sending}
                    onClick={() => sendMessage(item.prompt)}
                  >
                    <Icon size={15} />
                    {item.label}
                    <ArrowRight size={13} />
                  </button>
                );
              })}
            </div>
          </div>

          <form
            className="assistant-input-area"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
          >
            <div className="assistant-input-wrapper">
              <MessageCircle size={18} />

              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about your study schedule or progress..."
                maxLength={500}
                aria-label="Ask your study companion"
              />

              <span className="assistant-character-count">
                {input.length}/500
              </span>
            </div>

            <button
              type="submit"
              className="assistant-send-button"
              disabled={!input.trim() || sending}
              aria-label="Send message"
            >
              <Send size={17} />
            </button>
          </form>

          <div className="assistant-disclaimer">
            <Lightbulb size={13} />
            Guidance is generated from your available study data using
            predefined study-support rules. It is not a generative AI model.
          </div>
        </section>
      </section>
    </div>
  );
};

export default AIAssistant;
