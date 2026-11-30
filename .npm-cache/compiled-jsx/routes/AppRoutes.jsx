import { jsx, jsxs } from "react/jsx-runtime";
import { Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { Alert, Button, Empty, Loading } from "../components/ui.jsx";
import { useApp } from "../context/AppContext.jsx";
import DashboardLayout from "../layouts/DashboardLayout.jsx";
import Profile from "../pages/Profile.jsx";
import Landing from "../pages/public/Landing.jsx";
import { ForgotPassword, Login } from "../pages/public/AuthPages.jsx";
import FacultyOverview from "../pages/faculty/FacultyOverview.jsx";
import CourseDetails, { CourseManager, FacultyStudents } from "../pages/faculty/FacultyCourses.jsx";
import { FacultyAnalytics, FacultyRecordDetail, FacultyRecords } from "../pages/faculty/FacultyReports.jsx";
import { CreateSession, SessionQr } from "../pages/faculty/FacultySessions.jsx";
import { StudentAttendanceDetails, StudentCourses, StudentHistory, StudentOverview } from "../pages/student/StudentPages.jsx";
import Scanner from "../pages/student/Scanner.jsx";
import { AdminEnrollments, AdminOverview, AdminSystem, AdminUsers } from "../pages/admin/AdminPages.jsx";
function RequireRole({ role }) {
  const { user, ready, error } = useApp();
  const location = useLocation();
  if (!ready) return /* @__PURE__ */ jsx("main", { className: "route-state", children: /* @__PURE__ */ jsx(Loading, {}) });
  if (error) return /* @__PURE__ */ jsx("main", { className: "route-state", children: /* @__PURE__ */ jsx(Alert, { children: error }) });
  if (!user) return /* @__PURE__ */ jsx(Navigate, { to: `/login?role=${role}`, state: { returnTo: location.pathname + location.search, role }, replace: true });
  if (user.role !== role) return /* @__PURE__ */ jsx(Navigate, { to: `/${user.role}`, replace: true });
  return /* @__PURE__ */ jsx(Outlet, {});
}
function NotFound() {
  return /* @__PURE__ */ jsx("main", { className: "route-state", children: /* @__PURE__ */ jsx(Empty, { title: "Page not found", description: "This page may have moved.", children: /* @__PURE__ */ jsx(Button, { to: "/", children: "Back to home" }) }) });
}
function AppRoutes() {
  return /* @__PURE__ */ jsxs(Routes, { children: [
    /* @__PURE__ */ jsx(Route, { path: "/", element: /* @__PURE__ */ jsx(Landing, {}) }),
    /* @__PURE__ */ jsx(Route, { path: "/login", element: /* @__PURE__ */ jsx(Login, {}) }),
    /* @__PURE__ */ jsx(Route, { path: "/forgot-password", element: /* @__PURE__ */ jsx(ForgotPassword, {}) }),
    /* @__PURE__ */ jsx(Route, { path: "/faculty", element: /* @__PURE__ */ jsx(RequireRole, { role: "faculty" }), children: /* @__PURE__ */ jsxs(Route, { element: /* @__PURE__ */ jsx(DashboardLayout, {}), children: [
      /* @__PURE__ */ jsx(Route, { index: true, element: /* @__PURE__ */ jsx(FacultyOverview, {}) }),
      /* @__PURE__ */ jsx(Route, { path: "courses", element: /* @__PURE__ */ jsx(CourseManager, {}) }),
      /* @__PURE__ */ jsx(Route, { path: "courses/:id", element: /* @__PURE__ */ jsx(CourseDetails, {}) }),
      /* @__PURE__ */ jsx(Route, { path: "students", element: /* @__PURE__ */ jsx(FacultyStudents, {}) }),
      /* @__PURE__ */ jsx(Route, { path: "sessions/new", element: /* @__PURE__ */ jsx(CreateSession, {}) }),
      /* @__PURE__ */ jsx(Route, { path: "sessions/:id", element: /* @__PURE__ */ jsx(SessionQr, {}) }),
      /* @__PURE__ */ jsx(Route, { path: "records", element: /* @__PURE__ */ jsx(FacultyRecords, {}) }),
      /* @__PURE__ */ jsx(Route, { path: "records/:id", element: /* @__PURE__ */ jsx(FacultyRecordDetail, {}) }),
      /* @__PURE__ */ jsx(Route, { path: "analytics", element: /* @__PURE__ */ jsx(FacultyAnalytics, {}) }),
      /* @__PURE__ */ jsx(Route, { path: "profile", element: /* @__PURE__ */ jsx(Profile, {}) })
    ] }) }),
    /* @__PURE__ */ jsx(Route, { path: "/student", element: /* @__PURE__ */ jsx(RequireRole, { role: "student" }), children: /* @__PURE__ */ jsxs(Route, { element: /* @__PURE__ */ jsx(DashboardLayout, {}), children: [
      /* @__PURE__ */ jsx(Route, { index: true, element: /* @__PURE__ */ jsx(StudentOverview, {}) }),
      /* @__PURE__ */ jsx(Route, { path: "courses", element: /* @__PURE__ */ jsx(StudentCourses, {}) }),
      /* @__PURE__ */ jsx(Route, { path: "scanner", element: /* @__PURE__ */ jsx(Scanner, {}) }),
      /* @__PURE__ */ jsx(Route, { path: "history", element: /* @__PURE__ */ jsx(StudentHistory, {}) }),
      /* @__PURE__ */ jsx(Route, { path: "history/:id", element: /* @__PURE__ */ jsx(StudentAttendanceDetails, {}) }),
      /* @__PURE__ */ jsx(Route, { path: "profile", element: /* @__PURE__ */ jsx(Profile, {}) })
    ] }) }),
    /* @__PURE__ */ jsx(Route, { path: "/admin", element: /* @__PURE__ */ jsx(RequireRole, { role: "admin" }), children: /* @__PURE__ */ jsxs(Route, { element: /* @__PURE__ */ jsx(DashboardLayout, {}), children: [
      /* @__PURE__ */ jsx(Route, { index: true, element: /* @__PURE__ */ jsx(AdminOverview, {}) }),
      /* @__PURE__ */ jsx(Route, { path: "students", element: /* @__PURE__ */ jsx(AdminUsers, { role: "student" }, "student") }),
      /* @__PURE__ */ jsx(Route, { path: "faculty", element: /* @__PURE__ */ jsx(AdminUsers, { role: "faculty" }, "faculty") }),
      /* @__PURE__ */ jsx(Route, { path: "accounts", element: /* @__PURE__ */ jsx(AdminUsers, {}, "accounts") }),
      /* @__PURE__ */ jsx(Route, { path: "courses", element: /* @__PURE__ */ jsx(CourseManager, { admin: true }) }),
      /* @__PURE__ */ jsx(Route, { path: "enrollments", element: /* @__PURE__ */ jsx(AdminEnrollments, {}) }),
      /* @__PURE__ */ jsx(Route, { path: "system", element: /* @__PURE__ */ jsx(AdminSystem, {}) }),
      /* @__PURE__ */ jsx(Route, { path: "profile", element: /* @__PURE__ */ jsx(Profile, {}) })
    ] }) }),
    /* @__PURE__ */ jsx(Route, { path: "*", element: /* @__PURE__ */ jsx(NotFound, {}) })
  ] });
}
export {
  AppRoutes as default
};
