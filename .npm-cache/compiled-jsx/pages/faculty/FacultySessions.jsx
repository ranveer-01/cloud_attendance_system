import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, Check, Clock3, Copy, QrCode, RefreshCw, ScanLine, Square, UsersRound } from "rollcall-icons";
import QrImage from "rollcall-qr";
import { DetailLink } from "../../components/attendance.jsx";
import { ConfirmDialog } from "../../components/editors.jsx";
import { Alert, Badge, Button, Empty, PageIntro, Panel, Resource, SelectField, TextField } from "../../components/ui.jsx";
import { appConfig } from "../../config/appConfig.js";
import { useApp } from "../../context/AppContext.jsx";
import { useAction } from "../../hooks/useAction.js";
import { useWorkspace } from "../../hooks/useWorkspace.js";
import { sessionService } from "../../services/sessionService.js";
import { dateLabel, timeLabel } from "../../utils/format.js";
function CreateSession() {
  const source = useWorkspace();
  const [params] = useSearchParams();
  const { user } = useApp();
  const navigate = useNavigate();
  const [courseId, setCourseId] = useState(params.get("course") ?? "");
  const [title, setTitle] = useState("");
  const action = useAction();
  return /* @__PURE__ */ jsx(Resource, { source, children: (data) => {
    const live = data.sessionRows.find((session) => !session.endedAt && session.facultyId === user.id);
    const course = data.activeCourses.find((row) => row.id === courseId);
    const enrolled = data.activeEnrollments.filter((row) => row.courseId === course?.id).length;
    async function start(event) {
      event.preventDefault();
      const completed = await action.run(() => sessionService.start(user, { courseId, title }), "Attendance session started.");
      if (completed) navigate(`/faculty/sessions/${completed.result.id}`);
    }
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(PageIntro, { title: "Start attendance", description: "Choose a course and open a one-minute QR check-in window." }),
      live ? /* @__PURE__ */ jsx(Panel, { className: "detail-panel", children: /* @__PURE__ */ jsx(
        Empty,
        {
          icon: QrCode,
          title: "You already have an open session",
          description: `${data.courseById[live.courseId]?.title} \xB7 ${live.title}`,
          children: /* @__PURE__ */ jsx(Button, { to: `/faculty/sessions/${live.id}`, icon: ScanLine, children: "Return to session" })
        }
      ) }) : /* @__PURE__ */ jsxs("div", { className: "task-grid", children: [
        /* @__PURE__ */ jsx(Panel, { title: "Session information", children: /* @__PURE__ */ jsxs("form", { className: "form-stack profile-form", onSubmit: start, children: [
          /* @__PURE__ */ jsx(Alert, { children: action.error }),
          /* @__PURE__ */ jsxs(SelectField, { label: "Course", value: course?.id ?? "", required: true, onChange: (event) => setCourseId(event.target.value), children: [
            /* @__PURE__ */ jsx("option", { value: "", children: "Select an active course" }),
            data.activeCourses.map((row) => /* @__PURE__ */ jsxs("option", { value: row.id, children: [
              row.code,
              " \xB7 ",
              row.title,
              " (",
              row.section,
              ")"
            ] }, row.id))
          ] }),
          /* @__PURE__ */ jsx(
            TextField,
            {
              label: "Session title",
              value: title,
              maxLength: 80,
              required: true,
              onChange: (event) => setTitle(event.target.value),
              placeholder: "e.g. Lecture 11 \u2014 Virtualization"
            }
          ),
          course && /* @__PURE__ */ jsxs("div", { className: "roster-hint", children: [
            /* @__PURE__ */ jsx(UsersRound, { size: 17 }),
            " ",
            enrolled,
            " ",
            enrolled === 1 ? "student" : "students",
            " on the roster"
          ] }),
          !data.activeCourses.length && /* @__PURE__ */ jsx(Alert, { tone: "info", children: "Add an active course with students before starting attendance." }),
          /* @__PURE__ */ jsx(Button, { type: "submit", icon: ScanLine, disabled: action.busy || !enrolled, children: "Start attendance" })
        ] }) }),
        /* @__PURE__ */ jsx(Panel, { title: "During the session", className: "task-note", children: /* @__PURE__ */ jsxs("ol", { className: "steps", children: [
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx(QrCode, { size: 18 }) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("strong", { children: "Show the QR code" }),
              /* @__PURE__ */ jsx("p", { children: "Students scan it or enter the session code in their workspace." })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx(Clock3, { size: 18 }) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("strong", { children: "Refresh when needed" }),
              /* @__PURE__ */ jsxs("p", { children: [
                "Each QR code is valid for ",
                appConfig.qrDurationSeconds,
                " seconds."
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx(Check, { size: 18 }) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("strong", { children: "End the session" }),
              /* @__PURE__ */ jsx("p", { children: "The final roster appears in attendance records." })
            ] })
          ] })
        ] }) })
      ] })
    ] });
  } });
}
function SessionDisplay({ data, session }) {
  const { user, notify } = useApp();
  const [now, setNow] = useState(Date.now);
  const [confirm, setConfirm] = useState(false);
  const action = useAction();
  const course = data.courseById[session.courseId];
  const remaining = session.endedAt ? 0 : Math.max(0, Math.ceil((Date.parse(session.expiresAt) - now) / 1e3));
  useEffect(() => {
    if (session.endedAt) return;
    const update = () => setNow(Date.now());
    update();
    const timer = setInterval(update, 250);
    return () => clearInterval(timer);
  }, [session.expiresAt, session.endedAt]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(session.token);
      notify("Session code copied.");
    } catch {
      notify("Clipboard access is unavailable. Select and copy the session code.", "error");
    }
  }
  const active = remaining > 0 && session.token;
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
        description: `Started ${dateLabel(session.startedAt)} at ${timeLabel(session.startedAt)}`,
        children: [
          !session.endedAt && /* @__PURE__ */ jsx(Button, { icon: Square, variant: "secondary", onClick: () => setConfirm(true), children: "End session" }),
          /* @__PURE__ */ jsx(Button, { to: `/faculty/records/${session.id}`, variant: session.endedAt ? "primary" : "secondary", icon: UsersRound, children: "View roster" })
        ]
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "task-grid session-grid", children: [
      /* @__PURE__ */ jsxs(Panel, { className: "qr-panel", title: "Attendance QR", description: "Share this screen with your class.", children: [
        /* @__PURE__ */ jsx(Alert, { children: action.error }),
        /* @__PURE__ */ jsxs("div", { className: "qr-body", children: [
          /* @__PURE__ */ jsx("div", { className: "qr-status", "aria-live": "polite", children: /* @__PURE__ */ jsx(Badge, { tone: active ? "green" : "gray", children: session.endedAt ? "Session completed" : active ? "QR code active" : "QR code expired" }) }),
          active ? /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsx("div", { className: "qr-frame", children: /* @__PURE__ */ jsx(QrImage, { value: session.token, size: 224 }) }),
            /* @__PURE__ */ jsxs("div", { className: "qr-timer", children: [
              /* @__PURE__ */ jsx(Clock3, { size: 17 }),
              /* @__PURE__ */ jsx("strong", { children: `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, "0")}` }),
              /* @__PURE__ */ jsx("span", { children: "remaining" })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "countdown-track", children: /* @__PURE__ */ jsx("i", { style: { width: `${Math.min(100, remaining * 100 / appConfig.qrDurationSeconds)}%` } }) }),
            /* @__PURE__ */ jsxs("div", { className: "session-token", children: [
              /* @__PURE__ */ jsx("span", { children: "Session code" }),
              /* @__PURE__ */ jsx("code", { children: session.token }),
              /* @__PURE__ */ jsx("button", { type: "button", className: "icon-button", "aria-label": "Copy session code", onClick: copy, children: /* @__PURE__ */ jsx(Copy, { size: 16 }) })
            ] })
          ] }) : /* @__PURE__ */ jsx(
            Empty,
            {
              icon: session.endedAt ? Check : Clock3,
              title: session.endedAt ? "Attendance saved" : "This code has timed out",
              description: session.endedAt ? "The roster is now available in attendance records." : "Generate a fresh code to let more students check in."
            }
          ),
          !session.endedAt && /* @__PURE__ */ jsx(
            Button,
            {
              icon: RefreshCw,
              variant: "secondary",
              disabled: action.busy,
              onClick: () => action.run(() => sessionService.renew(user, session.id), "New QR code generated."),
              children: "Generate new QR code"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxs(Panel, { className: "task-note checkin-panel", title: "Class check-ins", description: session.endedAt ? "Final attendance count" : "Updates as students confirm attendance", children: [
        /* @__PURE__ */ jsxs("div", { className: "checkin-count", children: [
          /* @__PURE__ */ jsx("strong", { children: session.present }),
          /* @__PURE__ */ jsxs("span", { children: [
            " / ",
            session.total
          ] }),
          /* @__PURE__ */ jsx("p", { children: "students checked in" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "checkin-breakdown", children: [
          /* @__PURE__ */ jsx("span", { children: session.endedAt ? "Absent" : "Awaiting check-in" }),
          /* @__PURE__ */ jsx("strong", { children: session.total - session.present })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "checkin-link", children: /* @__PURE__ */ jsx(DetailLink, { to: `/faculty/records/${session.id}`, children: "Full session roster" }) })
      ] })
    ] }),
    confirm && /* @__PURE__ */ jsx(
      ConfirmDialog,
      {
        title: "End attendance session?",
        description: "The QR code will close and students without a check-in will be marked absent.",
        label: "End session",
        onConfirm: () => sessionService.end(user, session.id),
        onClose: () => setConfirm(false),
        success: "Attendance session ended."
      }
    )
  ] });
}
function SessionQr() {
  const { id } = useParams();
  const { user } = useApp();
  const source = useWorkspace();
  return /* @__PURE__ */ jsx(Resource, { source, children: (data) => {
    const session = data.sessionRows.find((row) => row.id === id && row.facultyId === user.id);
    return session ? /* @__PURE__ */ jsx(SessionDisplay, { data, session }, id) : /* @__PURE__ */ jsx(Empty, { title: "Session unavailable", children: /* @__PURE__ */ jsx(Button, { to: "/faculty/sessions/new", variant: "secondary", children: "Start attendance" }) });
  } });
}
export {
  CreateSession,
  SessionQr
};
