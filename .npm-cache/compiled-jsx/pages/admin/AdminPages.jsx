import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Activity, ArrowRight, BookOpen, CalendarDays, ChevronRight, GraduationCap, ListChecks, Plus, ShieldCheck, UsersRound } from "rollcall-icons";
import { CourseCell, DetailLink, MetricStrip, NameCell, Progress, SessionsTable, TrendPanel } from "../../components/attendance.jsx";
import { ConfirmDialog, EnrollmentEditor, UserEditor } from "../../components/editors.jsx";
import { Button, DataTable, PageIntro, Panel, Resource, SearchField, SelectField, StatusBadge } from "../../components/ui.jsx";
import { useApp } from "../../context/AppContext.jsx";
import { useWorkspace } from "../../hooks/useWorkspace.js";
import { courseService } from "../../services/courseService.js";
import { userService } from "../../services/userService.js";
import { summarize } from "../../utils/attendance.js";
import { dateLabel, matches, number, percent, roleName } from "../../utils/format.js";
const destinations = [
  { to: "/admin/students", title: "Students", icon: GraduationCap },
  { to: "/admin/faculty", title: "Faculty", icon: UsersRound },
  { to: "/admin/courses", title: "Courses", icon: BookOpen },
  { to: "/admin/enrollments", title: "Enrollments", icon: ListChecks },
  { to: "/admin/accounts", title: "User accounts", icon: ShieldCheck }
];
function AdminOverview() {
  const source = useWorkspace();
  return /* @__PURE__ */ jsx(Resource, { source, children: (data) => {
    const overall = summarize(data.completed);
    const active = (role) => data.users.filter((user) => user.active && user.role === role).length;
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(PageIntro, { title: "Administration", meta: "University overview", description: "Manage the academic directory and monitor attendance across the university.", children: /* @__PURE__ */ jsx(Button, { to: "/admin/system", icon: Activity, children: "System overview" }) }),
      /* @__PURE__ */ jsx(MetricStrip, { items: [
        { label: "Students", value: active("student"), detail: "Active accounts", icon: GraduationCap },
        { label: "Faculty", value: active("faculty"), detail: "Active accounts", icon: UsersRound, tone: "purple" },
        { label: "Courses", value: data.activeCourses.length, detail: "Active catalog", icon: BookOpen, tone: "green" },
        { label: "Attendance sessions", value: data.sessionRows.length, detail: `${data.completed.length} completed`, icon: CalendarDays, tone: "gold" }
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "admin-overview-grid", children: [
        /* @__PURE__ */ jsx(Panel, { title: "Academic directory", description: "Manage people, classes and access.", children: /* @__PURE__ */ jsx("div", { className: "directory-links", children: destinations.map(({ to, title, icon: Icon }) => /* @__PURE__ */ jsxs(Link, { to, children: [
          /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx(Icon, { size: 18 }) }),
          /* @__PURE__ */ jsx("strong", { children: title }),
          /* @__PURE__ */ jsx(ChevronRight, { size: 17 })
        ] }, to)) }) }),
        /* @__PURE__ */ jsx(Panel, { title: "Campus attendance", description: "Across all completed sessions", className: "campus-attendance", children: /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("strong", { children: percent(overall.rate) }),
          /* @__PURE__ */ jsx(Progress, { value: overall.rate }),
          /* @__PURE__ */ jsxs("p", { children: [
            number(overall.present),
            " check-ins across ",
            number(overall.total),
            " expected attendances."
          ] }),
          /* @__PURE__ */ jsx(DetailLink, { to: "/admin/system", children: "View attendance statistics" })
        ] }) })
      ] }),
      /* @__PURE__ */ jsx(Panel, { title: "Recent attendance sessions", action: /* @__PURE__ */ jsx(DetailLink, { to: "/admin/system", children: "View all activity" }), children: /* @__PURE__ */ jsx(SessionsTable, { rows: data.sessionRows.slice(0, 5), courses: data.courseById }) })
    ] });
  } });
}
function AdminUsers({ role }) {
  const source = useWorkspace();
  const { user } = useApp();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [editor, setEditor] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const title = role === "student" ? "Manage students" : role === "faculty" ? "Manage faculty" : "User accounts";
  return /* @__PURE__ */ jsx(Resource, { source, children: (data) => {
    const rows = data.users.filter((account) => (!(role || roleFilter) || account.role === (role || roleFilter)) && (!status || account.active === (status === "active")) && matches(query, account.name, account.email, account.reference, account.department)).sort((a, b) => a.name.localeCompare(b.name));
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(PageIntro, { title, description: role ? `Manage ${roleName[role].toLowerCase()} profiles and account access.` : "Create and manage sign-in access for all workspace roles.", children: /* @__PURE__ */ jsxs(Button, { icon: Plus, onClick: () => setEditor({}), children: [
        "Add ",
        role || "account"
      ] }) }),
      /* @__PURE__ */ jsxs(Panel, { children: [
        /* @__PURE__ */ jsxs("div", { className: "table-toolbar", children: [
          /* @__PURE__ */ jsx(SearchField, { value: query, onChange: setQuery, placeholder: "Search name, email or ID\u2026" }),
          !role && /* @__PURE__ */ jsxs(SelectField, { className: "filter", label: "Role", value: roleFilter, onChange: (event) => setRoleFilter(event.target.value), children: [
            /* @__PURE__ */ jsx("option", { value: "", children: "All roles" }),
            Object.entries(roleName).map(([key, label]) => /* @__PURE__ */ jsx("option", { value: key, children: label }, key))
          ] }),
          /* @__PURE__ */ jsxs(SelectField, { className: "filter", label: "Account status", value: status, onChange: (event) => setStatus(event.target.value), children: [
            /* @__PURE__ */ jsx("option", { value: "", children: "All statuses" }),
            /* @__PURE__ */ jsx("option", { value: "active", children: "Active" }),
            /* @__PURE__ */ jsx("option", { value: "inactive", children: "Inactive" })
          ] })
        ] }),
        /* @__PURE__ */ jsx(DataTable, { caption: title, rows, empty: "No accounts found", columns: [
          { key: "name", label: "Name", render: (row) => /* @__PURE__ */ jsx(NameCell, { user: row }) },
          { key: "email", label: "Email address" },
          ...role ? [] : [{ key: "role", label: "Role", render: (row) => roleName[row.role] }],
          { key: "department", label: role === "student" ? "Programme" : "Department" },
          { key: "status", label: "Status", render: (row) => /* @__PURE__ */ jsx(StatusBadge, { status: row.active ? "Active" : "Inactive" }) },
          {
            key: "actions",
            label: /* @__PURE__ */ jsx("span", { className: "sr-only", children: "Actions" }),
            className: "table-end",
            render: (row) => /* @__PURE__ */ jsxs("div", { className: "table-actions", children: [
              /* @__PURE__ */ jsx("button", { className: "plain-button", "aria-label": `Edit ${row.name}`, onClick: () => setEditor({ account: row }), children: "Edit" }),
              row.id !== user.id && /* @__PURE__ */ jsx(
                "button",
                {
                  className: "plain-button",
                  "aria-label": `${row.active ? "Deactivate" : "Activate"} ${row.name}`,
                  onClick: () => setConfirm(row),
                  children: row.active ? "Deactivate" : "Activate"
                }
              )
            ] })
          }
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "table-footer", children: [
          rows.length,
          " ",
          rows.length === 1 ? "account" : "accounts"
        ] })
      ] }),
      editor && /* @__PURE__ */ jsx(UserEditor, { account: editor.account, initialRole: role, onClose: () => setEditor(null) }),
      confirm && /* @__PURE__ */ jsx(
        ConfirmDialog,
        {
          title: confirm.active ? "Deactivate account?" : "Activate account?",
          description: confirm.active ? `${confirm.name} will lose sign-in access. Their existing records will be kept.` : `${confirm.name} will regain access to the workspace.`,
          label: confirm.active ? "Deactivate" : "Activate",
          destructive: confirm.active,
          onConfirm: () => userService.setActive(user, confirm.id, !confirm.active),
          onClose: () => setConfirm(null),
          success: confirm.active ? "Account deactivated." : "Account activated."
        }
      )
    ] });
  } });
}
function AdminEnrollments() {
  const source = useWorkspace();
  const { user } = useApp();
  const [query, setQuery] = useState("");
  const [courseId, setCourseId] = useState("");
  const [editor, setEditor] = useState(false);
  const [confirm, setConfirm] = useState(null);
  return /* @__PURE__ */ jsx(Resource, { source, children: (data) => {
    const rows = data.enrollments.filter((row) => row.active && (!courseId || row.courseId === courseId)).map((row) => ({ ...row, student: data.userById[row.studentId], course: data.courseById[row.courseId] })).filter((row) => row.student && row.course && matches(query, row.student.name, row.student.reference, row.course.title, row.course.code)).sort((a, b) => b.enrolledAt.localeCompare(a.enrolledAt));
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(PageIntro, { title: "Manage enrollments", description: "Add students to class rosters and review existing enrollments.", children: /* @__PURE__ */ jsx(Button, { icon: Plus, onClick: () => setEditor(true), disabled: !data.activeCourses.length, children: "Add enrollment" }) }),
      /* @__PURE__ */ jsxs(Panel, { children: [
        /* @__PURE__ */ jsxs("div", { className: "table-toolbar", children: [
          /* @__PURE__ */ jsx(SearchField, { value: query, onChange: setQuery, placeholder: "Search students or courses\u2026" }),
          /* @__PURE__ */ jsxs(SelectField, { className: "filter", label: "Course", value: courseId, onChange: (event) => setCourseId(event.target.value), children: [
            /* @__PURE__ */ jsx("option", { value: "", children: "All courses" }),
            data.courses.map((course) => /* @__PURE__ */ jsxs("option", { value: course.id, children: [
              course.code,
              " \xB7 ",
              course.section
            ] }, course.id))
          ] })
        ] }),
        /* @__PURE__ */ jsx(DataTable, { caption: "Course enrollments", rows, empty: "No enrollments found", columns: [
          { key: "student", label: "Student", render: (row) => /* @__PURE__ */ jsx(NameCell, { user: row.student }) },
          { key: "course", label: "Course", render: (row) => /* @__PURE__ */ jsx(CourseCell, { course: row.course }) },
          { key: "date", label: "Enrolled on", render: (row) => dateLabel(row.enrolledAt) },
          { key: "status", label: "Status", render: (row) => /* @__PURE__ */ jsx(StatusBadge, { status: row.student.active && row.course.active ? "Active" : "Inactive" }) },
          {
            key: "action",
            label: /* @__PURE__ */ jsx("span", { className: "sr-only", children: "Action" }),
            className: "table-end",
            render: (row) => /* @__PURE__ */ jsx("button", { className: "plain-button danger-text", onClick: () => setConfirm(row), children: "Remove" })
          }
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "table-footer", children: [
          rows.length,
          " ",
          rows.length === 1 ? "enrollment" : "enrollments"
        ] })
      ] }),
      editor && /* @__PURE__ */ jsx(
        EnrollmentEditor,
        {
          courses: data.activeCourses,
          students: data.users.filter((row) => row.role === "student"),
          enrollments: data.enrollments,
          initialCourse: data.activeCourses.some((course) => course.id === courseId) ? courseId : void 0,
          onClose: () => setEditor(false)
        }
      ),
      confirm && /* @__PURE__ */ jsx(
        ConfirmDialog,
        {
          title: "Remove enrollment?",
          description: `Remove ${confirm.student.name} from ${confirm.course.title}. Previous attendance will be kept.`,
          label: "Remove enrollment",
          onConfirm: () => courseService.removeEnrollment(user, confirm.id),
          onClose: () => setConfirm(null),
          success: "Enrollment removed."
        }
      )
    ] });
  } });
}
function AdminSystem() {
  const source = useWorkspace();
  const [range, setRange] = useState(6);
  const [courseId, setCourseId] = useState("");
  return /* @__PURE__ */ jsx(Resource, { source, children: (data) => {
    const rows = data.sessionRows.filter((row) => !courseId || row.courseId === courseId);
    const completed = rows.filter((row) => row.endedAt);
    const overall = summarize(completed);
    const courses = data.courses.filter((row) => !courseId || row.id === courseId).map((course) => ({ ...course, ...summarize(completed.filter((row) => row.courseId === course.id)) }));
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(PageIntro, { title: "System overview", description: "Review aggregate attendance and session activity across the university.", children: /* @__PURE__ */ jsx(Button, { to: "/admin", icon: ArrowRight, variant: "secondary", children: "Back to administration" }) }),
      /* @__PURE__ */ jsxs("div", { className: "section-filters", children: [
        /* @__PURE__ */ jsxs(SelectField, { className: "filter", label: "Course", value: courseId, onChange: (event) => setCourseId(event.target.value), children: [
          /* @__PURE__ */ jsx("option", { value: "", children: "All courses" }),
          data.courses.map((course) => /* @__PURE__ */ jsxs("option", { value: course.id, children: [
            course.code,
            " \xB7 ",
            course.title
          ] }, course.id))
        ] }),
        /* @__PURE__ */ jsxs(SelectField, { className: "filter", label: "Trend range", value: range, onChange: (event) => setRange(Number(event.target.value)), children: [
          /* @__PURE__ */ jsx("option", { value: 4, children: "Last 4 weeks" }),
          /* @__PURE__ */ jsx("option", { value: 6, children: "Last 6 weeks" }),
          /* @__PURE__ */ jsx("option", { value: 8, children: "Last 8 weeks" })
        ] })
      ] }),
      /* @__PURE__ */ jsx(MetricStrip, { items: [
        { label: "Average attendance", value: percent(overall.rate), icon: Activity, tone: "green" },
        { label: "Recorded check-ins", value: overall.present, icon: ListChecks },
        { label: "Completed sessions", value: completed.length, icon: CalendarDays, tone: "gold" },
        { label: "Open sessions", value: rows.length - completed.length, icon: CalendarDays, tone: "purple" }
      ] }),
      /* @__PURE__ */ jsx(TrendPanel, { rows: completed, weeks: range }),
      /* @__PURE__ */ jsx(Panel, { className: "spaced-panel", title: "Attendance by course", children: /* @__PURE__ */ jsx(DataTable, { caption: "Attendance by course", rows: courses, columns: [
        { key: "course", label: "Course", render: (row) => /* @__PURE__ */ jsx(CourseCell, { course: row }) },
        { key: "present", label: "Check-ins" },
        { key: "total", label: "Expected" },
        { key: "attendance", label: "Attendance", render: (row) => /* @__PURE__ */ jsx(Progress, { value: row.rate }) }
      ] }) }),
      /* @__PURE__ */ jsx(Panel, { className: "spaced-panel", title: "Session activity", children: /* @__PURE__ */ jsx(SessionsTable, { rows, courses: data.courseById }) })
    ] });
  } });
}
export {
  AdminEnrollments,
  AdminOverview,
  AdminSystem,
  AdminUsers
};
