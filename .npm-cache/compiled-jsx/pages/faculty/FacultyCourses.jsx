import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, BookOpen, ChevronRight, Plus, ScanLine, Settings2 } from "rollcall-icons";
import { CourseCell, NameCell, Progress, SessionsTable } from "../../components/attendance.jsx";
import { ConfirmDialog, CourseEditor, EnrollmentEditor } from "../../components/editors.jsx";
import { Button, DataTable, Empty, PageIntro, Panel, Resource, SearchField, SelectField, StatusBadge } from "../../components/ui.jsx";
import { useApp } from "../../context/AppContext.jsx";
import { useWorkspace } from "../../hooks/useWorkspace.js";
import { appConfig } from "../../config/appConfig.js";
import { courseService } from "../../services/courseService.js";
import { summarize } from "../../utils/attendance.js";
import { matches, percent } from "../../utils/format.js";
function CourseManager({ admin = false }) {
  const source = useWorkspace();
  const { user } = useApp();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [editor, setEditor] = useState(null);
  const [confirm, setConfirm] = useState(null);
  return /* @__PURE__ */ jsx(Resource, { source, children: (data) => {
    const rows = data.courses.filter((course) => matches(query, course.title, course.code, course.section, course.department) && (status === "all" || course.active === (status === "active")));
    const columns = [
      { key: "course", label: "Course", render: (row) => /* @__PURE__ */ jsx(CourseCell, { course: row, to: admin ? void 0 : `/faculty/courses/${row.id}` }) },
      { key: "department", label: "Department" },
      ...admin ? [{ key: "faculty", label: "Faculty", render: (row) => data.userById[row.facultyId]?.name || "\u2014" }] : [],
      { key: "students", label: "Students", render: (row) => data.activeEnrollments.filter((entry) => entry.courseId === row.id).length },
      { key: "term", label: "Semester" },
      { key: "status", label: "Status", render: (row) => /* @__PURE__ */ jsx(StatusBadge, { status: row.active ? "Active" : "Archived" }) },
      { key: "actions", label: /* @__PURE__ */ jsx("span", { className: "sr-only", children: "Actions" }), className: "table-end", render: (row) => admin ? /* @__PURE__ */ jsxs("div", { className: "table-actions", children: [
        /* @__PURE__ */ jsx("button", { className: "plain-button", onClick: () => setEditor({ course: row }), children: "Edit" }),
        /* @__PURE__ */ jsx("button", { className: "plain-button", onClick: () => setConfirm(row), children: row.active ? "Archive" : "Restore" })
      ] }) : /* @__PURE__ */ jsx(Link, { className: "icon-button", to: `/faculty/courses/${row.id}`, "aria-label": `View ${row.title}`, children: /* @__PURE__ */ jsx(ChevronRight, { size: 17 }) }) }
    ];
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(PageIntro, { title: admin ? "Manage courses" : "My courses", description: admin ? "Add courses, assign faculty and manage the university catalog." : "Manage your assigned courses, class rosters and attendance sessions.", children: /* @__PURE__ */ jsx(Button, { icon: Plus, onClick: () => setEditor({}), children: "Add course" }) }),
      /* @__PURE__ */ jsxs(Panel, { children: [
        /* @__PURE__ */ jsxs("div", { className: "table-toolbar", children: [
          /* @__PURE__ */ jsx(SearchField, { value: query, onChange: setQuery, placeholder: "Search courses\u2026" }),
          /* @__PURE__ */ jsxs(SelectField, { className: "filter", label: "Course status", value: status, onChange: (event) => setStatus(event.target.value), children: [
            /* @__PURE__ */ jsx("option", { value: "all", children: "All statuses" }),
            /* @__PURE__ */ jsx("option", { value: "active", children: "Active" }),
            /* @__PURE__ */ jsx("option", { value: "archived", children: "Archived" })
          ] })
        ] }),
        /* @__PURE__ */ jsx(
          DataTable,
          {
            columns,
            rows,
            caption: "Course catalog",
            empty: "No courses found",
            description: "Add a course or adjust your filters."
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "table-footer", children: [
          rows.length,
          " ",
          rows.length === 1 ? "course" : "courses"
        ] })
      ] }),
      editor && /* @__PURE__ */ jsx(CourseEditor, { course: editor.course, faculty: data.users.filter((person) => person.role === "faculty"), onClose: () => setEditor(null) }),
      confirm && /* @__PURE__ */ jsx(
        ConfirmDialog,
        {
          title: confirm.active ? "Archive course?" : "Restore course?",
          description: confirm.active ? `${confirm.title} will close to new enrollments and sessions. Its history will be kept.` : `${confirm.title} will be available for new enrollments and sessions.`,
          label: confirm.active ? "Archive course" : "Restore course",
          destructive: confirm.active,
          onConfirm: () => courseService.setActive(user, confirm.id, !confirm.active),
          onClose: () => setConfirm(null),
          success: confirm.active ? "Course archived." : "Course restored."
        }
      )
    ] });
  } });
}
function CourseDetails() {
  const { id } = useParams();
  const { user } = useApp();
  const source = useWorkspace();
  const [tab, setTab] = useState("roster");
  const [edit, setEdit] = useState(false);
  const [enroll, setEnroll] = useState(false);
  const [confirm, setConfirm] = useState(null);
  return /* @__PURE__ */ jsx(Resource, { source, children: (data) => {
    const course = data.courseById[id];
    if (!course) return /* @__PURE__ */ jsx(Empty, { title: "Course unavailable", description: "Choose a course from your catalog.", children: /* @__PURE__ */ jsx(Button, { to: "/faculty/courses", variant: "secondary", children: "Back to courses" }) });
    const sessions = data.sessionRows.filter((row) => row.courseId === id);
    const roster = data.studentRows(id);
    const columns = [
      { key: "name", label: "Student", render: (row) => /* @__PURE__ */ jsx(NameCell, { user: row.student }) },
      { key: "department", label: "Programme", render: (row) => row.student.department },
      { key: "sessions", label: "Attended", render: (row) => `${row.present} / ${row.total}` },
      { key: "rate", label: "Attendance", render: (row) => /* @__PURE__ */ jsx(Progress, { value: row.rate }) },
      {
        key: "action",
        label: /* @__PURE__ */ jsx("span", { className: "sr-only", children: "Actions" }),
        className: "table-end",
        render: (row) => /* @__PURE__ */ jsx("button", { className: "plain-button danger-text", onClick: () => setConfirm({ enrollment: row }), children: "Remove" })
      }
    ];
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsxs(Link, { to: "/faculty/courses", className: "text-link back-link", children: [
        /* @__PURE__ */ jsx(ArrowLeft, { size: 15 }),
        " My courses"
      ] }),
      /* @__PURE__ */ jsxs(PageIntro, { title: course.title, description: course.description, meta: `${course.code} \xB7 ${course.section}`, children: [
        /* @__PURE__ */ jsx(Button, { icon: Settings2, variant: "secondary", onClick: () => setEdit(true), children: "Edit course" }),
        course.active && /* @__PURE__ */ jsx(Button, { icon: ScanLine, to: `/faculty/sessions/new?course=${id}`, children: "Start attendance" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "course-summary panel", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx(BookOpen, { size: 21 }),
          /* @__PURE__ */ jsx("strong", { children: course.section }),
          /* @__PURE__ */ jsx("span", { children: course.term })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("span", { children: "Department" }),
          /* @__PURE__ */ jsx("strong", { children: course.department })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("span", { children: "Location" }),
          /* @__PURE__ */ jsx("strong", { children: course.location || "\u2014" })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("span", { children: "Attendance" }),
          /* @__PURE__ */ jsx("strong", { children: percent(summarize(sessions.filter((row) => row.endedAt)).rate) })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("span", { children: "Course status" }),
          /* @__PURE__ */ jsx(StatusBadge, { status: course.active ? "Active" : "Archived" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs(Panel, { children: [
        /* @__PURE__ */ jsxs("div", { className: "panel-tabs", children: [
          /* @__PURE__ */ jsxs("div", { className: "tabs", "aria-label": "Course sections", children: [
            /* @__PURE__ */ jsxs("button", { onClick: () => setTab("roster"), "aria-pressed": tab === "roster", children: [
              "Student roster ",
              /* @__PURE__ */ jsx("small", { children: roster.length })
            ] }),
            /* @__PURE__ */ jsxs("button", { onClick: () => setTab("sessions"), "aria-pressed": tab === "sessions", children: [
              "Sessions ",
              /* @__PURE__ */ jsx("small", { children: sessions.length })
            ] })
          ] }),
          tab === "roster" && course.active && /* @__PURE__ */ jsx(Button, { icon: Plus, variant: "secondary", onClick: () => setEnroll(true), children: "Enroll student" })
        ] }),
        tab === "roster" ? /* @__PURE__ */ jsx(
          DataTable,
          {
            columns,
            rows: roster,
            caption: "Course student roster",
            empty: "No active students",
            description: "Enroll a student to add them to the class roster."
          }
        ) : /* @__PURE__ */ jsx(SessionsTable, { rows: sessions, courses: data.courseById, linkBase: "/faculty/records" })
      ] }),
      /* @__PURE__ */ jsx("button", { className: "plain-button back-link", onClick: () => setConfirm({ course }), children: course.active ? "Archive course" : "Restore course" }),
      edit && /* @__PURE__ */ jsx(CourseEditor, { course, onClose: () => setEdit(false) }),
      enroll && /* @__PURE__ */ jsx(
        EnrollmentEditor,
        {
          courses: [course],
          students: data.users.filter((row) => row.role === "student"),
          enrollments: data.enrollments,
          initialCourse: id,
          onClose: () => setEnroll(false)
        }
      ),
      confirm?.enrollment && /* @__PURE__ */ jsx(
        ConfirmDialog,
        {
          title: "Remove enrollment?",
          description: `Remove ${confirm.enrollment.student.name} from the roster for new sessions. Existing records will be kept.`,
          label: "Remove student",
          onConfirm: () => courseService.removeEnrollment(user, confirm.enrollment.enrollment.id),
          onClose: () => setConfirm(null),
          success: "Enrollment removed."
        }
      ),
      confirm?.course && /* @__PURE__ */ jsx(
        ConfirmDialog,
        {
          title: course.active ? "Archive course?" : "Restore course?",
          description: course.active ? "New attendance sessions and enrollments will be paused for this course." : "This course will be available for sessions and enrollments.",
          label: course.active ? "Archive course" : "Restore course",
          destructive: course.active,
          onConfirm: () => courseService.setActive(user, id, !course.active),
          onClose: () => setConfirm(null),
          success: course.active ? "Course archived." : "Course restored."
        }
      )
    ] });
  } });
}
function FacultyStudents() {
  const source = useWorkspace();
  const [query, setQuery] = useState("");
  const [courseId, setCourseId] = useState("");
  const [enroll, setEnroll] = useState(false);
  return /* @__PURE__ */ jsx(Resource, { source, children: (data) => {
    const rows = data.studentRows(courseId).filter(({ student }) => matches(query, student.name, student.reference, student.email));
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(PageIntro, { title: "Students", description: "Find students on your course rosters and review their attendance.", children: /* @__PURE__ */ jsx(Button, { icon: Plus, onClick: () => setEnroll(true), disabled: !data.activeCourses.length, children: "Enroll student" }) }),
      /* @__PURE__ */ jsxs(Panel, { children: [
        /* @__PURE__ */ jsxs("div", { className: "table-toolbar", children: [
          /* @__PURE__ */ jsx(SearchField, { value: query, onChange: setQuery, placeholder: "Search name or roll number\u2026" }),
          /* @__PURE__ */ jsxs(SelectField, { className: "filter", label: "Course", value: courseId, onChange: (event) => setCourseId(event.target.value), children: [
            /* @__PURE__ */ jsx("option", { value: "", children: "All courses" }),
            data.activeCourses.map((row) => /* @__PURE__ */ jsxs("option", { value: row.id, children: [
              row.code,
              " \xB7 ",
              row.section
            ] }, row.id))
          ] })
        ] }),
        /* @__PURE__ */ jsx(DataTable, { caption: "Enrolled students", rows, columns: [
          { key: "name", label: "Student", render: (row) => /* @__PURE__ */ jsx(NameCell, { user: row.student }) },
          { key: "email", label: "Email", render: (row) => row.student.email },
          { key: "department", label: "Programme", render: (row) => row.student.department },
          { key: "attended", label: "Attended", render: (row) => `${row.present} / ${row.total}` },
          { key: "rate", label: "Attendance", render: (row) => /* @__PURE__ */ jsx(Progress, { value: row.rate }) },
          { key: "threshold", label: "Status", render: (row) => row.rate === null ? "\u2014" : row.rate < appConfig.attendanceThreshold ? /* @__PURE__ */ jsx("span", { className: "danger-text", children: "Below threshold" }) : /* @__PURE__ */ jsx("span", { className: "positive-text", children: "On track" }) }
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "table-footer", children: [
          rows.length,
          " ",
          rows.length === 1 ? "student" : "students"
        ] })
      ] }),
      enroll && /* @__PURE__ */ jsx(
        EnrollmentEditor,
        {
          courses: data.activeCourses,
          students: data.users.filter((row) => row.role === "student"),
          enrollments: data.enrollments,
          initialCourse: courseId || void 0,
          onClose: () => setEnroll(false)
        }
      )
    ] });
  } });
}
export {
  CourseManager,
  FacultyStudents,
  CourseDetails as default
};
