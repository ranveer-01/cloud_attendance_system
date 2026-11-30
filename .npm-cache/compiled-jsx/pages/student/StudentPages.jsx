import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, BookOpen, CalendarDays, Check, ChevronRight, CircleAlert, ScanLine } from "rollcall-icons";
import { CourseCell, DetailLink, HistoryTable, Progress } from "../../components/attendance.jsx";
import { Alert, Button, DataTable, Empty, PageIntro, Panel, Resource, SearchField, SelectField, StatusBadge } from "../../components/ui.jsx";
import { appConfig } from "../../config/appConfig.js";
import { useApp } from "../../context/AppContext.jsx";
import { useWorkspace } from "../../hooks/useWorkspace.js";
import { summarize } from "../../utils/attendance.js";
import { dateLabel, matches, percent, timeLabel } from "../../utils/format.js";
const threshold = appConfig.attendanceThreshold;
function StudentOverview() {
  const { user } = useApp();
  const source = useWorkspace();
  return /* @__PURE__ */ jsx(Resource, { source, children: (data) => {
    const history = data.studentHistory(user.id);
    const overall = summarize(history);
    const courses = data.activeCourses.filter((course) => data.activeEnrollments.some((row) => row.courseId === course.id));
    const courseRows = courses.map((course) => ({ ...course, ...summarize(history.filter((row) => row.courseId === course.id)) }));
    const low = courseRows.filter((course) => course.rate !== null && course.rate < threshold);
    const isLow = overall.rate !== null && overall.rate < threshold;
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(PageIntro, { title: `Hi, ${user.name.split(" ")[0]}`, meta: "Student overview", description: "Check in to class and keep track of your attendance.", children: /* @__PURE__ */ jsx(Button, { to: "/student/scanner", icon: ScanLine, children: "Scan QR code" }) }),
      /* @__PURE__ */ jsxs("section", { className: "student-hero", "aria-label": "Overall attendance", children: [
        /* @__PURE__ */ jsxs("div", { className: "student-score", children: [
          /* @__PURE__ */ jsx("span", { children: "Overall attendance" }),
          /* @__PURE__ */ jsx("strong", { children: percent(overall.rate) }),
          /* @__PURE__ */ jsxs("p", { children: [
            overall.present,
            " of ",
            overall.total,
            " sessions attended"
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "student-hero-details", children: [
          /* @__PURE__ */ jsx(Progress, { value: overall.rate }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsxs("span", { children: [
              /* @__PURE__ */ jsx(BookOpen, { size: 18 }),
              " ",
              courses.length,
              " enrolled ",
              courses.length === 1 ? "course" : "courses"
            ] }),
            /* @__PURE__ */ jsxs("span", { children: [
              /* @__PURE__ */ jsx(CalendarDays, { size: 18 }),
              " ",
              threshold,
              "% attendance requirement"
            ] })
          ] })
        ] })
      ] }),
      (isLow || low.length > 0) && /* @__PURE__ */ jsx("div", { className: "spaced-panel", children: /* @__PURE__ */ jsxs(Alert, { tone: "warning", children: [
        /* @__PURE__ */ jsx("strong", { children: isLow ? `Your overall attendance is below ${threshold}%.` : "One or more courses need attention." }),
        low.length > 0 && /* @__PURE__ */ jsxs("span", { children: [
          " ",
          low.map((course) => `${course.title} (${percent(course.rate)})`).join(", "),
          "."
        ] })
      ] }) }),
      /* @__PURE__ */ jsx(
        Panel,
        {
          className: "spaced-panel",
          title: "My courses",
          description: "Attendance by course",
          action: /* @__PURE__ */ jsx(DetailLink, { to: "/student/courses", children: "All courses" }),
          children: courseRows.length ? /* @__PURE__ */ jsx("div", { className: "student-course-list", children: courseRows.map((course) => /* @__PURE__ */ jsxs(Link, { to: `/student/history?course=${course.id}`, children: [
            /* @__PURE__ */ jsx(CourseCell, { course }),
            /* @__PURE__ */ jsx(Progress, { value: course.rate }),
            /* @__PURE__ */ jsx(ChevronRight, { size: 17 })
          ] }, course.id)) }) : /* @__PURE__ */ jsx(Empty, { title: "No active courses", description: "New enrollments will appear here." })
        }
      ),
      /* @__PURE__ */ jsx(
        Panel,
        {
          className: "spaced-panel",
          title: "Recent attendance",
          description: "Your most recent class records",
          action: /* @__PURE__ */ jsx(DetailLink, { to: "/student/history", children: "View history" }),
          children: /* @__PURE__ */ jsx(HistoryTable, { rows: history.slice(0, 5), courses: data.courseById, compact: true })
        }
      )
    ] });
  } });
}
function StudentCourses() {
  const { user } = useApp();
  const source = useWorkspace();
  const [query, setQuery] = useState("");
  return /* @__PURE__ */ jsx(Resource, { source, children: (data) => {
    const history = data.studentHistory(user.id);
    const rows = data.courses.filter((course) => matches(query, course.title, course.code, course.section)).map((course) => ({
      ...course,
      ...summarize(history.filter((row) => row.courseId === course.id)),
      enrolled: data.activeEnrollments.some((row) => row.courseId === course.id)
    }));
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(PageIntro, { title: "My courses", description: "See your enrollments, instructors and course attendance." }),
      /* @__PURE__ */ jsxs(Panel, { children: [
        /* @__PURE__ */ jsx("div", { className: "table-toolbar", children: /* @__PURE__ */ jsx(SearchField, { value: query, onChange: setQuery, placeholder: "Search courses\u2026" }) }),
        /* @__PURE__ */ jsx(DataTable, { caption: "My courses", rows, empty: "No courses found", columns: [
          { key: "course", label: "Course", render: (row) => /* @__PURE__ */ jsx(CourseCell, { course: row, to: `/student/history?course=${row.id}` }) },
          { key: "instructor", label: "Instructor", render: (row) => data.userById[row.facultyId]?.name ?? "\u2014" },
          { key: "term", label: "Semester" },
          { key: "attendance", label: "Attendance", render: (row) => /* @__PURE__ */ jsx(Progress, { value: row.rate }) },
          { key: "status", label: "Enrollment", render: (row) => /* @__PURE__ */ jsx(StatusBadge, { status: row.enrolled ? "Active" : "Inactive" }) }
        ] })
      ] })
    ] });
  } });
}
function StudentHistory() {
  const source = useWorkspace();
  const { user } = useApp();
  const [params, setParams] = useSearchParams();
  const [status, setStatus] = useState("");
  const [query, setQuery] = useState("");
  const courseId = params.get("course") || "";
  return /* @__PURE__ */ jsx(Resource, { source, children: (data) => {
    const rows = data.studentHistory(user.id).filter((row) => {
      const course = data.courseById[row.courseId];
      return (!courseId || courseId === row.courseId) && (!status || status === row.status) && matches(query, course?.title, course?.code, row.title);
    });
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(PageIntro, { title: "Attendance history", description: "Review every class and check the status of each session.", children: /* @__PURE__ */ jsx(Button, { to: "/student/scanner", icon: ScanLine, children: "Scan QR code" }) }),
      /* @__PURE__ */ jsxs(Panel, { children: [
        /* @__PURE__ */ jsxs("div", { className: "table-toolbar", children: [
          /* @__PURE__ */ jsx(SearchField, { value: query, onChange: setQuery, placeholder: "Search sessions\u2026" }),
          /* @__PURE__ */ jsxs(SelectField, { className: "filter", label: "Course", value: courseId, onChange: (event) => setParams(event.target.value ? { course: event.target.value } : {}, { replace: true }), children: [
            /* @__PURE__ */ jsx("option", { value: "", children: "All courses" }),
            data.courses.map((course) => /* @__PURE__ */ jsxs("option", { value: course.id, children: [
              course.code,
              " \xB7 ",
              course.title
            ] }, course.id))
          ] }),
          /* @__PURE__ */ jsxs(SelectField, { className: "filter", label: "Attendance status", value: status, onChange: (event) => setStatus(event.target.value), children: [
            /* @__PURE__ */ jsx("option", { value: "", children: "All statuses" }),
            /* @__PURE__ */ jsx("option", { children: "Present" }),
            /* @__PURE__ */ jsx("option", { children: "Absent" })
          ] })
        ] }),
        /* @__PURE__ */ jsx(HistoryTable, { rows, courses: data.courseById }),
        /* @__PURE__ */ jsxs("div", { className: "table-footer", children: [
          rows.length,
          " ",
          rows.length === 1 ? "record" : "records"
        ] })
      ] })
    ] });
  } });
}
function StudentAttendanceDetails() {
  const { id } = useParams();
  const { user } = useApp();
  const source = useWorkspace();
  return /* @__PURE__ */ jsx(Resource, { source, children: (data) => {
    const entry = data.studentHistory(user.id).find((row) => row.id === id);
    if (!entry) return /* @__PURE__ */ jsx(Empty, { title: "Attendance record unavailable", children: /* @__PURE__ */ jsx(Button, { variant: "secondary", to: "/student/history", children: "Back to history" }) });
    const course = data.courseById[entry.courseId];
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsxs(Link, { className: "text-link back-link", to: "/student/history", children: [
        /* @__PURE__ */ jsx(ArrowLeft, { size: 15 }),
        " Attendance history"
      ] }),
      /* @__PURE__ */ jsx(PageIntro, { title: entry.title, description: course.title, meta: `${course.code} \xB7 ${course.section}` }),
      /* @__PURE__ */ jsxs(Panel, { title: "Attendance details", className: "detail-panel", children: [
        /* @__PURE__ */ jsxs("div", { className: "detail-status", children: [
          /* @__PURE__ */ jsx("span", { className: entry.record ? "present" : "absent", children: entry.record ? /* @__PURE__ */ jsx(Check, { size: 23 }) : /* @__PURE__ */ jsx(CircleAlert, { size: 23 }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx(StatusBadge, { status: entry.status }),
            /* @__PURE__ */ jsx("p", { children: entry.record ? "Your attendance was recorded for this class." : "No check-in was recorded for this class." })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("dl", { className: "definition-list", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("dt", { children: "Class date" }),
            /* @__PURE__ */ jsx("dd", { children: dateLabel(entry.startedAt) })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("dt", { children: "Session time" }),
            /* @__PURE__ */ jsx("dd", { children: timeLabel(entry.startedAt) })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("dt", { children: "Check-in time" }),
            /* @__PURE__ */ jsx("dd", { children: entry.record ? timeLabel(entry.record.markedAt) : "\u2014" })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("dt", { children: "Check-in method" }),
            /* @__PURE__ */ jsx("dd", { children: entry.record ? entry.record.method === "qr" ? "QR scan" : "Session code" : "\u2014" })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("dt", { children: "Instructor" }),
            /* @__PURE__ */ jsx("dd", { children: data.userById[course.facultyId]?.name ?? "\u2014" })
          ] })
        ] })
      ] })
    ] });
  } });
}
export {
  StudentAttendanceDetails,
  StudentCourses,
  StudentHistory,
  StudentOverview
};
