import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { ArrowDownToLine, ArrowLeft, CalendarDays, ChartNoAxesCombined, ClipboardList, ScanLine, UsersRound } from "rollcall-icons";
import { MetricStrip, NameCell, Progress, SessionsTable, TrendPanel } from "../../components/attendance.jsx";
import { Button, DataTable, Empty, PageIntro, Panel, Resource, SearchField, SelectField, StatusBadge } from "../../components/ui.jsx";
import { appConfig } from "../../config/appConfig.js";
import { useWorkspace } from "../../hooks/useWorkspace.js";
import { reportService } from "../../services/reportService.js";
import { summarize } from "../../utils/attendance.js";
import { dateLabel, matches, percent, timeLabel } from "../../utils/format.js";
function CourseFilter({ data, value, onChange }) {
  return /* @__PURE__ */ jsxs(SelectField, { className: "filter", label: "Course", value, onChange: (event) => onChange(event.target.value), children: [
    /* @__PURE__ */ jsx("option", { value: "", children: "All courses" }),
    data.courses.map((course) => /* @__PURE__ */ jsxs("option", { value: course.id, children: [
      course.code,
      " \xB7 ",
      course.section
    ] }, course.id))
  ] });
}
function FacultyRecords() {
  const source = useWorkspace();
  const [courseId, setCourseId] = useState("");
  const [status, setStatus] = useState("");
  const [query, setQuery] = useState("");
  return /* @__PURE__ */ jsx(Resource, { source, children: (data) => {
    const rows = data.sessionRows.filter((session) => {
      const course = data.courseById[session.courseId];
      return (!courseId || courseId === session.courseId) && (!status || status === "completed" === Boolean(session.endedAt)) && matches(query, session.title, course?.code, course?.title);
    });
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(PageIntro, { title: "Attendance records", description: "Review session check-ins, see individual rosters and download records.", children: /* @__PURE__ */ jsx(Button, { variant: "secondary", icon: ArrowDownToLine, disabled: !rows.length, onClick: () => reportService.sessions(rows, data.courseById), children: "Export CSV" }) }),
      /* @__PURE__ */ jsxs(Panel, { children: [
        /* @__PURE__ */ jsxs("div", { className: "table-toolbar", children: [
          /* @__PURE__ */ jsx(SearchField, { value: query, onChange: setQuery, placeholder: "Search sessions\u2026" }),
          /* @__PURE__ */ jsx(CourseFilter, { data, value: courseId, onChange: setCourseId }),
          /* @__PURE__ */ jsxs(SelectField, { className: "filter", label: "Status", value: status, onChange: (event) => setStatus(event.target.value), children: [
            /* @__PURE__ */ jsx("option", { value: "", children: "All statuses" }),
            /* @__PURE__ */ jsx("option", { value: "open", children: "Open" }),
            /* @__PURE__ */ jsx("option", { value: "completed", children: "Completed" })
          ] })
        ] }),
        /* @__PURE__ */ jsx(SessionsTable, { rows, courses: data.courseById, linkBase: "/faculty/records" }),
        /* @__PURE__ */ jsxs("div", { className: "table-footer", children: [
          rows.length,
          " ",
          rows.length === 1 ? "session" : "sessions"
        ] })
      ] })
    ] });
  } });
}
function FacultyRecordDetail() {
  const source = useWorkspace();
  const { id } = useParams();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  return /* @__PURE__ */ jsx(Resource, { source, children: (data) => {
    const session = data.sessionRows.find((row) => row.id === id);
    if (!session) return /* @__PURE__ */ jsx(Empty, { title: "Session unavailable", children: /* @__PURE__ */ jsx(Button, { to: "/faculty/records", children: "Back to records" }) });
    const course = data.courseById[session.courseId];
    const roster = data.sessionRoster(session);
    const rows = roster.filter((row) => (!status || status === row.status) && matches(query, row.student.name, row.student.reference));
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsxs(Link, { className: "text-link back-link", to: "/faculty/records", children: [
        /* @__PURE__ */ jsx(ArrowLeft, { size: 15 }),
        " Attendance records"
      ] }),
      /* @__PURE__ */ jsxs(
        PageIntro,
        {
          title: session.title,
          meta: `${course.code} \xB7 ${course.title}`,
          description: `${dateLabel(session.startedAt)} at ${timeLabel(session.startedAt)} \xB7 ${session.endedAt ? "Completed" : "Open"}`,
          children: [
            !session.endedAt && /* @__PURE__ */ jsx(Button, { to: `/faculty/sessions/${id}`, icon: ScanLine, children: "Open QR code" }),
            /* @__PURE__ */ jsx(
              Button,
              {
                icon: ArrowDownToLine,
                variant: "secondary",
                disabled: !rows.length,
                onClick: () => reportService.sessionRoster(course, session, rows),
                children: "Export roster"
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsx(MetricStrip, { items: [
        { label: "Students on roster", value: session.total, icon: UsersRound },
        { label: "Checked in", value: session.present, icon: ClipboardList, tone: "green" },
        { label: session.endedAt ? "Absent" : "Pending", value: session.total - session.present, icon: CalendarDays, tone: "gold" },
        { label: "Attendance", value: percent(session.rate), icon: ChartNoAxesCombined }
      ] }),
      /* @__PURE__ */ jsxs(Panel, { children: [
        /* @__PURE__ */ jsxs("div", { className: "table-toolbar", children: [
          /* @__PURE__ */ jsx(SearchField, { value: query, onChange: setQuery, placeholder: "Search students\u2026" }),
          /* @__PURE__ */ jsxs(SelectField, { className: "filter", label: "Check-in status", value: status, onChange: (event) => setStatus(event.target.value), children: [
            /* @__PURE__ */ jsx("option", { value: "", children: "All statuses" }),
            /* @__PURE__ */ jsx("option", { children: "Present" }),
            /* @__PURE__ */ jsx("option", { children: session.endedAt ? "Absent" : "Pending" })
          ] })
        ] }),
        /* @__PURE__ */ jsx(DataTable, { caption: "Session roster", rows, columns: [
          { key: "student", label: "Student", render: (row) => /* @__PURE__ */ jsx(NameCell, { user: row.student }) },
          { key: "status", label: "Status", render: (row) => /* @__PURE__ */ jsx(StatusBadge, { status: row.status }) },
          { key: "time", label: "Check-in time", render: (row) => row.record ? timeLabel(row.record.markedAt) : "\u2014" },
          { key: "method", label: "Method", render: (row) => row.record?.method === "qr" ? "QR scan" : row.record ? "Session code" : "\u2014" }
        ] })
      ] })
    ] });
  } });
}
function FacultyAnalytics() {
  const source = useWorkspace();
  const [params, setParams] = useSearchParams();
  const [courseId, setCourseId] = useState("");
  const [weeks, setWeeks] = useState(6);
  const [query, setQuery] = useState("");
  const risk = params.get("risk") === "low";
  return /* @__PURE__ */ jsx(Resource, { source, children: (data) => {
    const sessions = data.completed.filter((row) => !courseId || row.courseId === courseId);
    const students = data.studentRows(courseId);
    const low = students.filter((row) => row.rate !== null && row.rate < appConfig.attendanceThreshold);
    const rows = (risk ? low : students).filter((row) => matches(query, row.student.name, row.student.reference)).sort((a, b) => (a.rate ?? 101) - (b.rate ?? 101));
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(PageIntro, { title: "Attendance analytics", description: "Track class participation and identify students who may need a follow-up.", children: /* @__PURE__ */ jsx(Button, { variant: "secondary", icon: ArrowDownToLine, disabled: !rows.length, onClick: () => reportService.students(rows), children: "Export CSV" }) }),
      /* @__PURE__ */ jsxs("div", { className: "section-filters", children: [
        /* @__PURE__ */ jsx(CourseFilter, { data, value: courseId, onChange: setCourseId }),
        /* @__PURE__ */ jsxs(SelectField, { className: "filter", label: "Trend range", value: weeks, onChange: (event) => setWeeks(Number(event.target.value)), children: [
          /* @__PURE__ */ jsx("option", { value: 4, children: "Last 4 weeks" }),
          /* @__PURE__ */ jsx("option", { value: 6, children: "Last 6 weeks" }),
          /* @__PURE__ */ jsx("option", { value: 8, children: "Last 8 weeks" })
        ] })
      ] }),
      /* @__PURE__ */ jsx(MetricStrip, { items: [
        { label: "Average attendance", value: percent(summarize(sessions).rate), icon: ChartNoAxesCombined, tone: "green" },
        { label: "Completed sessions", value: sessions.length, icon: CalendarDays, tone: "gold" },
        { label: "Enrolled students", value: students.length, icon: UsersRound },
        { label: `Below ${appConfig.attendanceThreshold}%`, value: low.length, icon: ClipboardList, tone: "red" }
      ] }),
      /* @__PURE__ */ jsx(TrendPanel, { rows: sessions, weeks }),
      /* @__PURE__ */ jsxs(Panel, { className: "spaced-panel", title: "Student attendance", description: `Below ${appConfig.attendanceThreshold}% is flagged for follow-up.`, children: [
        /* @__PURE__ */ jsxs("div", { className: "table-toolbar", children: [
          /* @__PURE__ */ jsx(SearchField, { value: query, onChange: setQuery, placeholder: "Search students\u2026" }),
          /* @__PURE__ */ jsxs("label", { className: "check-filter", children: [
            /* @__PURE__ */ jsx("input", { type: "checkbox", checked: risk, onChange: (event) => setParams(event.target.checked ? { risk: "low" } : {}, { replace: true }) }),
            "Below ",
            appConfig.attendanceThreshold,
            "% only"
          ] })
        ] }),
        /* @__PURE__ */ jsx(DataTable, { caption: "Student attendance rates", rows, columns: [
          { key: "student", label: "Student", render: (row) => /* @__PURE__ */ jsx(NameCell, { user: row.student }) },
          { key: "present", label: "Present" },
          { key: "total", label: "Sessions" },
          { key: "rate", label: "Attendance", render: (row) => /* @__PURE__ */ jsx(Progress, { value: row.rate }) }
        ] })
      ] })
    ] });
  } });
}
export {
  FacultyAnalytics,
  FacultyRecordDetail,
  FacultyRecords
};
