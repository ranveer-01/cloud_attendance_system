import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { ArrowRight, BookOpen, ChevronRight } from "rollcall-icons";
import { Link } from "react-router-dom";
import AttendanceChart from "rollcall-chart";
import { appConfig } from "../config/appConfig.js";
import { attendanceTrend, summarize } from "../utils/attendance.js";
import { dateLabel, number, percent, timeLabel } from "../utils/format.js";
import { Avatar, DataTable, Empty, Panel, StatusBadge } from "./ui.jsx";
function MetricStrip({ items, className = "" }) {
  return /* @__PURE__ */ jsx("div", { className: `metric-strip ${className}`, children: items.map(
    ({ label, value, detail, icon: Icon, tone }) => /* @__PURE__ */ jsxs("div", { className: "metric", children: [
      /* @__PURE__ */ jsxs("div", { className: "metric-label", children: [
        /* @__PURE__ */ jsx("span", { className: `metric-icon ${tone || ""}`, children: /* @__PURE__ */ jsx(Icon, { size: 17, strokeWidth: 1.75 }) }),
        label
      ] }),
      /* @__PURE__ */ jsx("strong", { children: typeof value === "number" ? number(value) : value }),
      detail && /* @__PURE__ */ jsx("span", { className: "metric-detail", children: detail })
    ] }, label)
  ) });
}
function Progress({ value }) {
  const low = value !== null && value < appConfig.attendanceThreshold;
  return /* @__PURE__ */ jsxs("div", { className: `rate-progress ${low ? "rate-low" : ""}`, children: [
    /* @__PURE__ */ jsx(
      "div",
      {
        className: "progress-track",
        role: "meter",
        "aria-label": "Attendance rate",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": value ?? 0,
        "aria-valuetext": value === null ? "No sessions yet" : percent(value),
        children: /* @__PURE__ */ jsx("i", { style: { width: `${value ?? 0}%` } })
      }
    ),
    /* @__PURE__ */ jsx("strong", { children: percent(value) })
  ] });
}
function TrendPanel({ rows, weeks = 6, action }) {
  const summary = summarize(rows);
  return /* @__PURE__ */ jsx(Panel, { className: "trend-panel", title: "Attendance trend", description: `Weekly check-ins across the last ${weeks} weeks`, action, children: rows.length ? /* @__PURE__ */ jsxs("div", { className: "trend-content", children: [
    /* @__PURE__ */ jsxs("div", { className: "trend-stat", children: [
      /* @__PURE__ */ jsx("strong", { children: percent(summary.rate) }),
      /* @__PURE__ */ jsx("span", { children: "Average attendance" })
    ] }),
    /* @__PURE__ */ jsx(AttendanceChart, { points: attendanceTrend(rows, weeks) })
  ] }) : /* @__PURE__ */ jsx(Empty, { title: "No attendance to chart", description: "Completed attendance sessions will appear here." }) });
}
function NameCell({ user, detail }) {
  return /* @__PURE__ */ jsxs("div", { className: "name-cell", children: [
    /* @__PURE__ */ jsx(Avatar, { name: user.name, tone: user.role }),
    /* @__PURE__ */ jsxs("span", { children: [
      /* @__PURE__ */ jsx("strong", { children: user.name }),
      /* @__PURE__ */ jsx("small", { children: detail ?? user.reference })
    ] })
  ] });
}
function CourseCell({ course, to }) {
  if (!course) return "\u2014";
  const content = /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("strong", { children: course.title }),
    /* @__PURE__ */ jsxs("small", { children: [
      course.code,
      " \xB7 ",
      course.section
    ] })
  ] });
  return /* @__PURE__ */ jsxs("div", { className: "course-cell", children: [
    /* @__PURE__ */ jsx("span", { className: "course-symbol", children: /* @__PURE__ */ jsx(BookOpen, { size: 18 }) }),
    to ? /* @__PURE__ */ jsx(Link, { className: "cell-stack", to, children: content }) : /* @__PURE__ */ jsx("span", { className: "cell-stack", children: content })
  ] });
}
function SessionsTable({ rows, courses, linkBase, compact = false }) {
  const columns = [
    { key: "course", label: "Course", render: (row) => /* @__PURE__ */ jsx(CourseCell, { course: courses[row.courseId] }) },
    { key: "title", label: "Session", render: (row) => /* @__PURE__ */ jsx("strong", { className: "cell-emphasis", children: row.title }) },
    { key: "startedAt", label: "Date", render: (row) => dateLabel(row.startedAt) },
    { key: "rate", label: "Check-ins", render: (row) => /* @__PURE__ */ jsxs("span", { className: "ratio", children: [
      row.present,
      /* @__PURE__ */ jsxs("small", { children: [
        " / ",
        row.total
      ] })
    ] }) },
    { key: "status", label: "Status", render: (row) => /* @__PURE__ */ jsx(StatusBadge, { status: row.endedAt ? "Completed" : "Open" }) }
  ];
  if (linkBase) columns.push({
    key: "details",
    label: /* @__PURE__ */ jsx("span", { className: "sr-only", children: "Details" }),
    className: "table-end",
    render: (row) => /* @__PURE__ */ jsx(Link, { className: "icon-button", "aria-label": `View ${row.title} for ${courses[row.courseId]?.title}`, to: `${linkBase}/${row.id}`, children: /* @__PURE__ */ jsx(ChevronRight, { size: 17 }) })
  });
  return /* @__PURE__ */ jsx(
    DataTable,
    {
      columns: compact ? columns.filter((column) => column.key !== "title") : columns,
      rows,
      caption: "Attendance sessions",
      empty: "No sessions found",
      description: "Start an attendance session or adjust your filters."
    }
  );
}
function HistoryTable({ rows, courses, compact = false }) {
  const columns = [
    { key: "course", label: "Course", render: (row) => /* @__PURE__ */ jsx(CourseCell, { course: courses[row.courseId] }) },
    { key: "title", label: "Session" },
    { key: "startedAt", label: "Class date", render: (row) => dateLabel(row.startedAt) },
    { key: "time", label: "Check-in", render: (row) => row.record ? timeLabel(row.record.markedAt) : "\u2014" },
    { key: "status", label: "Status", render: (row) => /* @__PURE__ */ jsx(StatusBadge, { status: row.status }) },
    {
      key: "details",
      label: /* @__PURE__ */ jsx("span", { className: "sr-only", children: "Details" }),
      className: "table-end",
      render: (row) => /* @__PURE__ */ jsx(Link, { className: "icon-button", "aria-label": `View ${row.title} attendance`, to: `/student/history/${row.id}`, children: /* @__PURE__ */ jsx(ChevronRight, { size: 17 }) })
    }
  ];
  return /* @__PURE__ */ jsx(
    DataTable,
    {
      columns: compact ? columns.filter((column) => !["title", "time"].includes(column.key)) : columns,
      rows,
      caption: "Attendance history",
      empty: "No attendance records found",
      description: "Your class attendance will appear here after a session."
    }
  );
}
function DetailLink({ to, children }) {
  return /* @__PURE__ */ jsxs(Link, { className: "text-link", to, children: [
    children,
    /* @__PURE__ */ jsx(ArrowRight, { size: 15 })
  ] });
}
export {
  CourseCell,
  DetailLink,
  HistoryTable,
  MetricStrip,
  NameCell,
  Progress,
  SessionsTable,
  TrendPanel
};
