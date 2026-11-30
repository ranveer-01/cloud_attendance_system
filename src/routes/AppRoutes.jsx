import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { Alert, Button, Empty, Loading } from '../components/ui.jsx'
import { useApp } from '../context/AppContext.jsx'
import DashboardLayout from '../layouts/DashboardLayout.jsx'
import Profile from '../pages/Profile.jsx'
import Landing from '../pages/public/Landing.jsx'
import { ForgotPassword, Login } from '../pages/public/AuthPages.jsx'
import FacultyOverview from '../pages/faculty/FacultyOverview.jsx'
import CourseDetails, { CourseManager, FacultyStudents } from '../pages/faculty/FacultyCourses.jsx'
import { FacultyAnalytics, FacultyRecordDetail, FacultyRecords } from '../pages/faculty/FacultyReports.jsx'
import { CreateSession, SessionQr } from '../pages/faculty/FacultySessions.jsx'
import { StudentAttendanceDetails, StudentCourses, StudentHistory, StudentOverview } from '../pages/student/StudentPages.jsx'
import Scanner from '../pages/student/Scanner.jsx'
import { AdminEnrollments, AdminOverview, AdminSystem, AdminUsers } from '../pages/admin/AdminPages.jsx'

function RequireRole({ role }) {
  const { user, ready, error } = useApp()
  const location = useLocation()
  if (!ready) return <main className="route-state"><Loading /></main>
  if (error) return <main className="route-state"><Alert>{error}</Alert></main>
  if (!user) return <Navigate to={`/login?role=${role}`} state={{ returnTo: location.pathname + location.search, role }} replace />
  if (user.role !== role) return <Navigate to={`/${user.role}`} replace />
  return <Outlet />
}

function NotFound() {
  return <main className="route-state"><Empty title="Page not found" description="This page may have moved.">
    <Button to="/">Back to home</Button>
  </Empty></main>
}

export default function AppRoutes() {
  return <Routes>
    <Route path="/" element={<Landing />} />
    <Route path="/login" element={<Login />} />
    <Route path="/forgot-password" element={<ForgotPassword />} />
    <Route path="/faculty" element={<RequireRole role="faculty" />}>
      <Route element={<DashboardLayout />}>
        <Route index element={<FacultyOverview />} />
        <Route path="courses" element={<CourseManager />} />
        <Route path="courses/:id" element={<CourseDetails />} />
        <Route path="students" element={<FacultyStudents />} />
        <Route path="sessions/new" element={<CreateSession />} />
        <Route path="sessions/:id" element={<SessionQr />} />
        <Route path="records" element={<FacultyRecords />} />
        <Route path="records/:id" element={<FacultyRecordDetail />} />
        <Route path="analytics" element={<FacultyAnalytics />} />
        <Route path="profile" element={<Profile />} />
      </Route>
    </Route>
    <Route path="/student" element={<RequireRole role="student" />}>
      <Route element={<DashboardLayout />}>
        <Route index element={<StudentOverview />} />
        <Route path="courses" element={<StudentCourses />} />
        <Route path="scanner" element={<Scanner />} />
        <Route path="history" element={<StudentHistory />} />
        <Route path="history/:id" element={<StudentAttendanceDetails />} />
        <Route path="profile" element={<Profile />} />
      </Route>
    </Route>
    <Route path="/admin" element={<RequireRole role="admin" />}>
      <Route element={<DashboardLayout />}>
        <Route index element={<AdminOverview />} />
        <Route path="students" element={<AdminUsers key="student" role="student" />} />
        <Route path="faculty" element={<AdminUsers key="faculty" role="faculty" />} />
        <Route path="accounts" element={<AdminUsers key="accounts" />} />
        <Route path="courses" element={<CourseManager admin />} />
        <Route path="enrollments" element={<AdminEnrollments />} />
        <Route path="system" element={<AdminSystem />} />
        <Route path="profile" element={<Profile />} />
      </Route>
    </Route>
    <Route path="*" element={<NotFound />} />
  </Routes>
}
