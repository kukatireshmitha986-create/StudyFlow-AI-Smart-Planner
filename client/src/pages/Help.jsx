
import { useState } from "react";
import {
  HelpCircle,
  Search,
  BookOpen,
  CalendarDays,
  Brain,
  BarChart3,
  ShieldCheck,
  ChevronDown,
  MessageCircle,
  Mail,
  ExternalLink,
  Lightbulb,
  CircleHelp,
} from "lucide-react";
import "./Help.css";

const faqs = [
  {
    category: "Getting Started",
    question: "What is StudyFlow AI?",
    answer:
      "StudyFlow AI is a study management application that helps you organize study sessions, monitor learning progress, manage notes, practice quizzes, and build consistent study habits.",
  },
  {
    category: "Getting Started",
    question: "How do I create my first study session?",
    answer:
      "Open the Study Planner page, select a date, and choose Add Study Session. Enter your subject, topic, date, duration, and reminder time, then save your session.",
  },
  {
    category: "Study Planning",
    question: "Can I edit or delete a study session?",
    answer:
      "Yes. Open your Study Planner or Dashboard, locate the session, and use the edit or delete action. Your changes are saved through your authenticated account.",
  },
  {
    category: "Study Planning",
    question: "How do I mark a session as completed?",
    answer:
      "Use the edit option for the relevant session and change its status to Completed. Your analytics and progress summaries use the updated session status.",
  },
  {
    category: "Analytics",
    question: "How is my study completion rate calculated?",
    answer:
      "The completion rate is calculated by dividing completed study sessions by all recorded study sessions and multiplying by 100. The result changes as you update your sessions.",
  },
  {
    category: "Analytics",
    question: "Why does my analytics page show limited information?",
    answer:
      "Analytics are based on the study sessions recorded in your account. Add more sessions and update their statuses to generate more meaningful progress summaries.",
  },
  {
    category: "Learning Tools",
    question: "Are notes and course progress saved?",
    answer:
      "Notes, course progress, quiz history, and several personal learning tools are saved in your browser's local storage. They are browser-specific and are not currently synchronized across devices.",
  },
  {
    category: "Learning Tools",
    question: "How does the AI Assistant work?",
    answer:
      "The current assistant uses predefined rules and your available study-session information to provide study suggestions. It is not currently powered by a connected generative AI model.",
  },
  {
    category: "Learning Tools",
    question: "Does the Focus Timer record my study time?",
    answer:
      "The Focus page records completed focus cycles in local browser storage. These records are separate from your planned study sessions.",
  },
  {
    category: "Account & Privacy",
    question: "Are my study sessions private?",
    answer:
      "Study sessions are associated with your authenticated account. The application uses protected API routes to retrieve and manage your session records.",
  },
  {
    category: "Account & Privacy",
    question: "Will my local data appear on another device?",
    answer:
      "Not automatically. Browser-local information such as notes, quiz history, and course progress stays in the browser where it was created. Only features connected to your account backend can synchronize through that backend.",
  },
  {
    category: "Account & Privacy",
    question: "Do reminders send emails or push notifications?",
    answer:
      "Reminder preferences can be configured in Settings, but the current application does not send real email or browser push notifications.",
  },
];

const categories = [
  "All Topics",
  "Getting Started",
  "Study Planning",
  "Analytics",
  "Learning Tools",
  "Account & Privacy",
];

const categoryIcons = {
  "Getting Started": BookOpen,
  "Study Planning": CalendarDays,
  Analytics: BarChart3,
  "Learning Tools": Brain,
  "Account & Privacy": ShieldCheck,
};

const Help = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Topics");
  const [openFaq, setOpenFaq] = useState(0);

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory =
      activeCategory === "All Topics" ||
      faq.category === activeCategory;

    const query = search.trim().toLowerCase();

    const matchesSearch =
      !query ||
      faq.question.toLowerCase().includes(query) ||
      faq.answer.toLowerCase().includes(query) ||
      faq.category.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setOpenFaq(-1);
  };

  return (
    <div className="help-page">
      <section className="help-hero">
        <div className="help-hero-content">
          <span className="help-eyebrow">
            <CircleHelp size={14} />
            STUDYFLOW SUPPORT CENTER
          </span>

          <h1>How can we help you?</h1>

          <p>
            Find answers, understand your learning tools, and get
            more out of your StudyFlow AI experience.
          </p>

          <div className="help-search">
            <Search size={19} />

            <input
              type="text"
              placeholder="Search questions, features, or topics..."
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setOpenFaq(-1);
              }}
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        <div className="help-hero-icon">
          <HelpCircle size={68} />
        </div>
      </section>

      <section className="help-category-section">
        <div className="help-section-heading">
          <div>
            <h2>Browse help topics</h2>
            <p>Choose a category to find relevant answers.</p>
          </div>
        </div>

        <div className="help-category-grid">
          {categories.map((category) => {
            const Icon =
              categoryIcons[category] || BookOpen;

            return (
              <button
                type="button"
                key={category}
                className={`help-category-card ${
                  activeCategory === category ? "active" : ""
                }`}
                onClick={() => handleCategoryChange(category)}
              >
                <span className="help-category-icon">
                  <Icon size={19} />
                </span>

                <span>{category}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="help-faq-section">
        <div className="help-section-heading">
          <div>
            <h2>Frequently asked questions</h2>
            <p>
              {filteredFaqs.length} helpful answer
              {filteredFaqs.length === 1 ? "" : "s"} found
            </p>
          </div>

          <span className="help-faq-count">
            {activeCategory}
          </span>
        </div>

        {filteredFaqs.length > 0 ? (
          <div className="help-faq-list">
            {filteredFaqs.map((faq, index) => (
              <article
                className={`help-faq-item ${
                  openFaq === index ? "expanded" : ""
                }`}
                key={faq.question}
              >
                <button
                  type="button"
                  className="help-faq-question"
                  onClick={() =>
                    setOpenFaq(openFaq === index ? -1 : index)
                  }
                  aria-expanded={openFaq === index}
                >
                  <span>{faq.question}</span>

                  <ChevronDown
                    size={19}
                    className="help-faq-chevron"
                  />
                </button>

                {openFaq === index && (
                  <div className="help-faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}

                <span className="help-faq-category">
                  {faq.category}
                </span>
              </article>
            ))}
          </div>
        ) : (
          <div className="help-empty">
            <Search size={32} />
            <h3>No matching answers found</h3>
            <p>
              Try another keyword or select a different help category.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("All Topics");
                setOpenFaq(0);
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      <section className="help-tips-card">
        <div className="help-tips-icon">
          <Lightbulb size={25} />
        </div>

        <div>
          <h2>Make the most of StudyFlow AI</h2>
          <p>
            Start by planning a few study sessions, recording your
            learning progress, and reviewing your analytics regularly.
            Consistent tracking makes your study insights more useful.
          </p>
        </div>
      </section>

      <section className="help-contact-card">
        <div className="help-contact-icon">
          <MessageCircle size={25} />
        </div>

        <div className="help-contact-content">
          <h2>Still need help?</h2>
          <p>
            If you have a question that is not covered here, contact
            the StudyFlow support team.
          </p>

          <a href="mailto:support@studyflow.ai">
            <Mail size={15} />
            Contact Support
            <ExternalLink size={13} />
          </a>

          <span>
            Note: Replace this placeholder support address with your
            actual support email before publishing.
          </span>
        </div>
      </section>

      <footer className="help-footer">
        <HelpCircle size={15} />
        <span>StudyFlow AI Help Center</span>
        <span>·</span>
        <span>Learn smarter. Stay consistent.</span>
      </footer>
    </div>
  );
};

export default Help;
