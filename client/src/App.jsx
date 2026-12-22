
import { lazy, Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import AppLayout from "./components/AppLayout";

// Authentication pages
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));

// Main pages
const Dashboard = lazy(() => import("./pages/Dashboard"));
const StudyPlanner = lazy(() => import("./pages/StudyPlanner"));
const Analytics = lazy(() => import("./pages/Analytics"));
const Profile = lazy(() => import("./pages/Profile"));

// Learning pages
const Skills = lazy(() => import("./pages/Skills"));
const LearningPaths = lazy(() => import("./pages/LearningPaths"));
const Courses = lazy(() => import("./pages/Courses"));
const Notes = lazy(() => import("./pages/Notes"));
const Resources = lazy(() => import("./pages/Resources"));

// AI and practice pages
const AIAssistant = lazy(() => import("./pages/AIAssistant"));
const Quizzes = lazy(() => import("./pages/Quizzes"));
const WeakTopics = lazy(() => import("./pages/WeakTopics"));
const Revision = lazy(() => import("./pages/Revision"));

// Productivity pages
const Focus = lazy(() => import("./pages/Focus"));
const Achievements = lazy(() => import("./pages/Achievements"));
const Challenges = lazy(() => import("./pages/Challenges"));
const Notifications = lazy(() => import("./pages/Notifications"));

// Additional pages
const Reports = lazy(() => import("./pages/Reports"));
const Settings = lazy(() => import("./pages/Settings"));
const Help = lazy(() => import("./pages/Help"));

const PageLoader = () => (
  <div className="loading-screen">
    Loading StudyFlow AI...
  </div>
);

const HomeRedirect = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <PageLoader />;
  }

  return (
    <Navigate
      to={isAuthenticated ? "/dashboard" : "/login"}
      replace
    />
  );
};

const AppRoutes = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<HomeRedirect />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected application routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/planner" element={<StudyPlanner />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/profile" element={<Profile />} />

            <Route path="/skills" element={<Skills />} />
            <Route path="/learning-paths" element={<LearningPaths />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/notes" element={<Notes />} />
            <Route path="/resources" element={<Resources />} />

            <Route path="/ai-assistant" element={<AIAssistant />} />
            <Route path="/quizzes" element={<Quizzes />} />
            <Route path="/weak-topics" element={<WeakTopics />} />
            <Route path="/revision" element={<Revision />} />

            <Route path="/focus" element={<Focus />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/challenges" element={<Challenges />} />
            <Route path="/notifications" element={<Notifications />} />

            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/help" element={<Help />} />
          </Route>
        </Route>

        {/* Unknown routes */}
        <Route path="*" element={<HomeRedirect />} />
      </Routes>
    </Suspense>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
