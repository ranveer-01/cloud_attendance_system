import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { ArrowUpRight, BookOpen, CalendarDays, ChartNoAxesCombined, QrCode, ScanLine, UsersRound } from "rollcall-icons";
import { Link } from "react-router-dom";
import { DetailLink, MetricStrip, SessionsTable, TrendPanel } from "../../components/attendance.jsx";
import { Badge, Button, PageIntro, Panel, Resource } from "../../components/ui.jsx";
import { useApp } from "../../context/AppContext.jsx";
import { useWorkspace } from "../../hooks/useWorkspace.js";
import { appConfig } from "../../config/appConfig.js";
import { summarize } from "../../utils/attendance.js";
import { percent } from "../../utils/format.js";
function FacultyOverview() {
  const source = useWorkspace();
  const { user } = useApp();
  return /* @__PURE__ */ jsx(Resource, { source, children: (data) => {
    const overall = summarize(data.completed);
    const live = data.sessionRows.find((row) => !row.endedAt && row.facultyId === user.id);
    const low = data.studentRows().filter((row) => row.rate !== null && row.rate < appConfig.attendanceThreshold).length;
    const studentIds = new Set(data.activeEnrollments.map((row) => row.studentId));
    const greeting = user.name.startsWith("Dr.") ? `Dr. ${user.name.split(" ").at(-1)}` : user.name.split(" ")[0];
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(PageIntro, { title: `Welcome, ${greeting}`, description: "Here\u2019s what\u2019s happening across your courses.", meta: "Faculty overview", children: /* @__PURE__ */ jsx(Button, { icon: ScanLine, to: live ? `/faculty/sessions/${live.id}` : "/faculty/sessions/new", children: live ? "Open session" : "Start attendance" }) }),
      /* @__PURE__ */ jsx(MetricStrip, { items: [
        { label: "Courses", value: data.activeCourses.length, detail: "Active courses", icon: BookOpen },
        { label: "Enrolled students", value: studentIds.size, detail: "Across your courses", icon: UsersRound, tone: "purple" },
        { label: "Sessions conducted", value: data.completed.length, detail: "Completed sessions", icon: CalendarDays, tone: "gold" },
        { label: "Average attendance", value: percent(overall.rate), detail: "Across completed sessions", icon: ChartNoAxesCombined, tone: "green" }
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "overview-grid", children: [
        /* @__PURE__ */ jsx(TrendPanel, { rows: data.completed, action: /* @__PURE__ */ jsx(DetailLink, { to: "/faculty/analytics", children: "Analytics" }) }),
        /* @__PURE__ */ jsxs("section", { className: "quick-panel", children: [
          /* @__PURE__ */ jsx("div", { className: "quick-bg", "aria-hidden": "true" }),
          /* @__PURE__ */ jsx("span", { className: "quick-icon", children: /* @__PURE__ */ jsx(QrCode, { size: 23, strokeWidth: 1.65 }) }),
          live && /* @__PURE__ */ jsx(Badge, { tone: "green", children: "Session open" }),
          /* @__PURE__ */ jsx("h2", { children: live ? "Attendance is open" : "Take class attendance" }),
          /* @__PURE__ */ jsx("p", { children: live ? `${data.courseById[live.courseId]?.title} \xB7 ${live.title}` : "Open a session and share a one-minute QR code with your class." }),
          /* @__PURE__ */ jsx(Button, { variant: "light", to: live ? `/faculty/sessions/${live.id}` : "/faculty/sessions/new", icon: ArrowUpRight, children: live ? "Return to session" : "Open a session" })
        ] })
      ] }),
      /* @__PURE__ */ jsx(
        Panel,
        {
          title: "Recent attendance",
          description: "The latest sessions across your courses",
          action: /* @__PURE__ */ jsx(DetailLink, { to: "/faculty/records", children: "View records" }),
          children: /* @__PURE__ */ jsx(SessionsTable, { rows: data.sessionRows.slice(0, 5), courses: data.courseById, linkBase: "/faculty/records" })
        }
      ),
      low > 0 && /* @__PURE__ */ jsxs(Link, { to: "/faculty/analytics?risk=low", className: "followup-link", children: [
        /* @__PURE__ */ jsx(UsersRound, { size: 18 }),
        /* @__PURE__ */ jsxs("strong", { children: [
          low,
          " ",
          low === 1 ? "student" : "students",
          " below ",
          appConfig.attendanceThreshold,
          "% attendance"
        ] }),
        /* @__PURE__ */ jsx(ArrowUpRight, { size: 17 })
      ] })
    ] });
  } });
}
export {
  FacultyOverview as default
};
