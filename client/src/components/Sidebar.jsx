
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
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
  ChartNoAxesCombined,
  CalendarCheck,
  Settings,
  HelpCircle,
  GraduationCap,
  Menu,
  X,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const navigationGroups = [
  {
    title: "OVERVIEW",
    items: [
      { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
      { label: "Study Planner", path: "/planner", icon: CalendarCheck },
      { label: "Learning Analytics", path: "/analytics", icon: ChartNoAxesCombined },
    ],
  },
  {
    title: "MY LEARNING",
    items: [
      { label: "My Profile", path: "/profile", icon: UserRound },
      { label: "My Skills", path: "/skills", icon: Brain },
      { label: "Learning Paths", path: "/learning-paths", icon: Route },
      { label: "Courses & Subjects", path: "/courses", icon: BookOpen },
      { label: "Notes", path: "/notes", icon: NotebookPen },
      { label: "Resources", path: "/resources", icon: FolderOpen },
    ],
  },
  {
    title: "AI LEARNING TOOLS",
    items: [
      { label: "AI Study Assistant", path: "/ai-assistant", icon: Bot },
      { label: "Quiz Generator", path: "/quizzes", icon: ClipboardList },
      { label: "Weak Topic Detector", path: "/weak-topics", icon: Target },
      { label: "Smart Revision", path: "/revision", icon: RefreshCw },
    ],
  },
  {
    title: "PRODUCTIVITY",
    items: [
      { label: "Focus Room", path: "/focus", icon: Timer },
      { label: "Achievements", path: "/achievements", icon: Trophy },
      { label: "Streaks & Challenges", path: "/challenges", icon: Flame },
      { label: "Notifications", path: "/notifications", icon: Bell },
      { label: "Weekly Reports", path: "/reports", icon: ChartNoAxesCombined },
    ],
  },
  {
    title: "ACCOUNT",
    items: [
      { label: "Settings", path: "/settings", icon: Settings },
      { label: "Help & Support", path: "/help", icon: HelpCircle },
    ],
  },
];

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const closeMobileMenu = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <button
        className="sidebar-mobile-toggle"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle navigation"
      >
        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {mobileOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeMobileMenu}
        />
      )}

      <aside
        className={`app-sidebar ${collapsed ? "sidebar-collapsed" : ""} ${
          mobileOpen ? "sidebar-mobile-open" : ""
        }`}
      >
        <div className="sidebar-brand">
          <div className="sidebar-brand-icon">
            <GraduationCap size={24} />
          </div>

          {!collapsed && (
            <div className="sidebar-brand-text">
              <strong>StudyFlow AI</strong>
              <span>Learn smarter</span>
            </div>
          )}

          <button
            className="sidebar-collapse-button"
            onClick={() => setCollapsed(!collapsed)}
            aria-label="Toggle sidebar width"
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <ChevronRight size={17} />
            ) : (
              <ChevronLeft size={17} />
            )}
          </button>
        </div>

        <nav className="sidebar-navigation">
          {navigationGroups.map((group) => (
            <div className="sidebar-group" key={group.title}>
              {!collapsed && (
                <p className="sidebar-group-title">{group.title}</p>
              )}

              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/dashboard"}
                    className={({ isActive }) =>
                      `sidebar-link ${isActive ? "active" : ""}`
                    }
                    onClick={closeMobileMenu}
                    title={collapsed ? item.label : undefined}
                  >
                    <Icon size={19} />
                    {!collapsed && <span>{item.label}</span>}
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="sidebar-avatar">
              {user?.name?.charAt(0)?.toUpperCase() || "S"}
            </div>

            {!collapsed && (
              <div className="sidebar-user-info">
                <strong>{user?.name || "Student"}</strong>
                <span>My learning space</span>
              </div>
            )}
          </div>

          <button
            className="sidebar-logout"
            onClick={handleLogout}
            title="Logout"
          >
            <LogOut size={18} />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
