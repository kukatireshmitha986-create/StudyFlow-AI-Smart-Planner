import {
  CalendarCheck,
  ChartNoAxesCombined,
  UserRound,
  Brain,
  Route,
  BookOpen,
  NotebookPen,
  FolderOpen,
  Bot,
  ClipboardList,
  Target,
  RefreshCw,
  Timer,
  Trophy,
  Flame,
  Bell,
  Settings,
  HelpCircle,
  Sparkles,
  ArrowRight,
  Construction,
} from "lucide-react";

import { useLocation } from "react-router-dom";

const pageDetails = {
  "/planner": {
    title: "Study Planner",
    subtitle: "Organize your study schedule and stay consistent.",
    icon: CalendarCheck,
    features: [
      "Plan your study sessions",
      "Track upcoming tasks",
      "Manage your daily priorities",
    ],
  },
  "/analytics": {
    title: "Learning Analytics",
    subtitle: "Understand your learning progress with meaningful insights.",
    icon: ChartNoAxesCombined,
    features: [
      "Study performance overview",
      "Subject-wise progress",
      "Completion insights",
    ],
  },
  "/profile": {
    title: "My Profile",
    subtitle: "Manage your personal learning profile.",
    icon: UserRound,
    features: [
      "Personal information",
      "Learning preferences",
      "Academic goals",
    ],
  },
  "/skills": {
    title: "My Skills",
    subtitle: "Build and track your technical and academic skills.",
    icon: Brain,
    features: [
      "Skill tracking",
      "Learning goals",
      "Skill development progress",
    ],
  },
  "/learning-paths": {
    title: "Learning Paths",
    subtitle: "Follow structured paths to achieve your learning goals.",
    icon: Route,
    features: [
      "Structured learning roadmaps",
      "Milestone tracking",
      "Learning recommendations",
    ],
  },
  "/courses": {
    title: "Courses & Subjects",
    subtitle: "Keep your subjects and learning materials organized.",
    icon: BookOpen,
    features: [
      "Subject organization",
      "Course progress",
      "Study material tracking",
    ],
  },
  "/notes": {
    title: "My Notes",
    subtitle: "Your personal space for study notes and important concepts.",
    icon: NotebookPen,
    features: [
      "Organize notes",
      "Save important concepts",
      "Review learning material",
    ],
  },
  "/resources": {
    title: "Learning Resources",
    subtitle: "Organize useful resources for your learning journey.",
    icon: FolderOpen,
    features: [
      "Learning links",
      "Reference materials",
      "Useful study resources",
    ],
  },
  "/ai-assistant": {
    title: "AI Study Assistant",
    subtitle:
      "Your intelligent companion for a more focused learning experience.",
    icon: Bot,
    features: [
      "Study guidance",
      "Learning recommendations",
      "Study planning assistance",
    ],
  },
  "/quizzes": {
    title: "Quiz Generator",
    subtitle: "Practice concepts and strengthen your understanding.",
    icon: ClipboardList,
    features: [
      "Topic-based practice",
      "Knowledge checks",
      "Quiz progress",
    ],
  },
  "/weak-topics": {
    title: "Weak Topic Detector",
    subtitle: "Identify topics that need more attention.",
    icon: Target,
    features: [
      "Review pending topics",
      "Identify improvement areas",
      "Focus recommendations",
    ],
  },
  "/revision": {
    title: "Smart Revision",
    subtitle: "Make revision a consistent part of your study routine.",
    icon: RefreshCw,
    features: [
      "Revision planning",
      "Topic review",
      "Revision reminders",
    ],
  },
  "/focus": {
    title: "Focus Room",
    subtitle: "Create dedicated time for distraction-free studying.",
    icon: Timer,
    features: [
      "Focused study sessions",
      "Time management",
      "Study consistency",
    ],
  },
  "/achievements": {
    title: "Achievements",
    subtitle: "Celebrate your learning milestones.",
    icon: Trophy,
    features: [
      "Learning milestones",
      "Completed goals",
      "Personal progress",
    ],
  },
  "/challenges": {
    title: "Streaks & Challenges",
    subtitle: "Build consistency through achievable study challenges.",
    icon: Flame,
    features: [
      "Daily study goals",
      "Consistency tracking",
      "Personal challenges",
    ],
  },
  "/notifications": {
    title: "Notifications",
    subtitle: "Keep track of important study reminders.",
    icon: Bell,
    features: [
      "Study reminders",
      "Upcoming tasks",
      "Learning updates",
    ],
  },
  "/reports": {
    title: "Weekly Reports",
    subtitle: "Review your weekly study activity and progress.",
    icon: ChartNoAxesCombined,
    features: [
      "Weekly study summary",
      "Completed sessions",
      "Progress overview",
    ],
  },
  "/settings": {
    title: "Settings",
    subtitle: "Manage your StudyFlow AI experience.",
    icon: Settings,
    features: [
      "Account preferences",
      "Application settings",
      "Personalization",
    ],
  },
  "/help": {
    title: "Help & Support",
    subtitle: "Find guidance for using StudyFlow AI.",
    icon: HelpCircle,
    features: [
      "Getting started",
      "Feature guidance",
      "Support information",
    ],
  },
};

const FeaturePage = () => {
  const location = useLocation();
  const page = pageDetails[location.pathname];

  if (!page) {
    return <div className="feature-page">Page not found.</div>;
  }

  const PageIcon = page.icon;

  return (
    <div className="feature-page">
      <div className="feature-page-header">
        <div className="feature-page-icon">
          <PageIcon size={27} />
        </div>

        <div>
          <p className="feature-eyebrow">STUDYFLOW AI WORKSPACE</p>
          <h1>{page.title}</h1>
          <p className="feature-subtitle">{page.subtitle}</p>
        </div>
      </div>

      <div className="feature-welcome-card">
        <div>
          <span className="feature-card-label">
            <Sparkles size={15} /> YOUR LEARNING SPACE
          </span>
          <h2>Make every study session count.</h2>
          <p>
            Build better learning habits, stay organized, and make
            consistent progress toward your academic goals.
          </p>
        </div>
        <div className="feature-decoration">
          <PageIcon size={65} />
        </div>
      </div>

      <div className="feature-section-heading">
        <div>
          <h2>Explore this section</h2>
          <p>Your workspace for {page.title.toLowerCase()}.</p>
        </div>
      </div>

      <div className="feature-cards">
        {page.features.map((feature, index) => (
          <div className="feature-card" key={feature}>
            <div className="feature-card-number">
              0{index + 1}
            </div>
            <h3>{feature}</h3>
            <p>
              This workspace is ready for the next development phase.
            </p>
            <div className="feature-card-footer">
              <Construction size={16} />
              <span>Feature development</span>
            </div>
          </div>
        ))}
      </div>

      <div className="feature-bottom-note">
        <Sparkles size={18} />
        <span>
          Your StudyFlow AI workspace is growing. More interactive
          learning tools will be added here.
        </span>
        <ArrowRight size={17} />
      </div>
    </div>
  );
};

export default FeaturePage;