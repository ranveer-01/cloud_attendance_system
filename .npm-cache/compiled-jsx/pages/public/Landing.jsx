import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Check, GraduationCap, QrCode, ScanLine, ShieldCheck } from "rollcall-icons";
import { Link } from "react-router-dom";
import QrImage from "rollcall-qr";
import { Brand, Button } from "../../components/ui.jsx";
import { useApp } from "../../context/AppContext.jsx";
import { appConfig } from "../../config/appConfig.js";
const roles = [
  { role: "faculty", title: "Faculty", description: "Start a QR session, review your classes and spot students who need support.", icon: BookOpen },
  { role: "student", title: "Students", description: "Scan to check in and see how your attendance is tracking in each course.", icon: GraduationCap },
  { role: "admin", title: "Administrators", description: "Manage accounts, courses and enrollments from one university workspace.", icon: ShieldCheck }
];
function AttendancePreview() {
  const [studentView, setStudentView] = useState(false);
  return /* @__PURE__ */ jsxs("div", { className: "preview-stage", children: [
    /* @__PURE__ */ jsx("div", { className: "preview-grid", "aria-hidden": "true" }),
    /* @__PURE__ */ jsxs("div", { className: "preview-window", children: [
      /* @__PURE__ */ jsxs("div", { className: "preview-top", children: [
        /* @__PURE__ */ jsxs("span", { "aria-hidden": "true", children: [
          /* @__PURE__ */ jsx("i", {}),
          /* @__PURE__ */ jsx("i", {}),
          /* @__PURE__ */ jsx("i", {})
        ] }),
        /* @__PURE__ */ jsx("span", { children: "Rollcall preview" }),
        /* @__PURE__ */ jsxs("div", { className: "preview-toggle", "aria-label": "Preview workspace", children: [
          /* @__PURE__ */ jsx("button", { type: "button", "aria-pressed": !studentView, onClick: () => setStudentView(false), children: "Faculty" }),
          /* @__PURE__ */ jsx("button", { type: "button", "aria-pressed": studentView, onClick: () => setStudentView(true), children: "Student" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "preview-content", children: [
        /* @__PURE__ */ jsxs("div", { className: "preview-sidebar", "aria-hidden": "true", children: [
          /* @__PURE__ */ jsx("span", { className: "preview-brand", children: /* @__PURE__ */ jsx(ScanLine, { size: 19 }) }),
          /* @__PURE__ */ jsx(BookOpen, { size: 17 }),
          /* @__PURE__ */ jsx(QrCode, { size: 17 }),
          /* @__PURE__ */ jsx(GraduationCap, { size: 17 })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "preview-main", children: [
          /* @__PURE__ */ jsx("span", { className: "preview-label", children: studentView ? "STUDENT WORKSPACE" : "FACULTY WORKSPACE" }),
          /* @__PURE__ */ jsx("h2", { children: studentView ? "Class check-in" : "Attendance session" }),
          /* @__PURE__ */ jsxs("div", { className: "preview-session", children: [
            /* @__PURE__ */ jsxs("div", { className: "preview-session-info", children: [
              /* @__PURE__ */ jsxs("span", { children: [
                /* @__PURE__ */ jsx("i", {}),
                " ",
                studentView ? "Session found" : "QR check-in"
              ] }),
              /* @__PURE__ */ jsx("strong", { children: studentView ? "Confirm attendance" : "Scan to check in" }),
              /* @__PURE__ */ jsx("div", { className: "preview-line", "aria-hidden": "true" }),
              /* @__PURE__ */ jsx("div", { className: "preview-line short", "aria-hidden": "true" })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "preview-qr", "aria-hidden": "true", children: studentView ? /* @__PURE__ */ jsx("div", { className: "preview-scan", children: /* @__PURE__ */ jsx(ScanLine, { size: 34 }) }) : /* @__PURE__ */ jsx(QrImage, { value: "ROLLCALL-PREVIEW", size: 112 }) })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "preview-check", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx(Check, { size: 20, strokeWidth: 2.4 }) }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("strong", { children: "Attendance recorded" }),
        /* @__PURE__ */ jsx("small", { children: "Student check-in" })
      ] })
    ] })
  ] });
}
function Landing() {
  const { user } = useApp();
  return /* @__PURE__ */ jsxs("div", { className: "landing", children: [
    /* @__PURE__ */ jsx("header", { className: "public-header", children: /* @__PURE__ */ jsxs("div", { className: "public-width public-nav", children: [
      /* @__PURE__ */ jsx(Brand, {}),
      /* @__PURE__ */ jsxs("nav", { "aria-label": "Main navigation", children: [
        /* @__PURE__ */ jsx("a", { href: "#workspaces", children: "Workspaces" }),
        /* @__PURE__ */ jsx(Link, { to: user ? `/${user.role}` : "/login", children: user ? "Dashboard" : "Sign in" }),
        /* @__PURE__ */ jsx(Button, { to: user ? `/${user.role}` : "/login", icon: ArrowUpRight, children: "Open workspace" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs("main", { className: "public-width", children: [
      /* @__PURE__ */ jsxs("section", { className: "landing-hero", children: [
        /* @__PURE__ */ jsxs("div", { className: "landing-copy", children: [
          /* @__PURE__ */ jsxs("p", { className: "eyebrow", children: [
            /* @__PURE__ */ jsx("span", {}),
            " ",
            appConfig.institution,
            " \xB7 UCS531"
          ] }),
          /* @__PURE__ */ jsxs("h1", { children: [
            "University",
            /* @__PURE__ */ jsx("br", { className: "hero-break" }),
            " attendance,",
            /* @__PURE__ */ jsx("br", { className: "hero-break" }),
            " ",
            /* @__PURE__ */ jsx("em", { children: "in sync." })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "hero-description", children: "Run QR check-ins, follow attendance across courses and manage university records in one workspace." }),
          /* @__PURE__ */ jsxs("div", { className: "hero-actions", children: [
            /* @__PURE__ */ jsx(Button, { to: "/login", icon: ArrowRight, children: "Explore the demo" }),
            /* @__PURE__ */ jsx("a", { className: "text-link", href: "#workspaces", children: "View workspaces" })
          ] })
        ] }),
        /* @__PURE__ */ jsx(AttendancePreview, {})
      ] }),
      /* @__PURE__ */ jsxs("section", { className: "workspaces-section", id: "workspaces", "aria-labelledby": "workspaces-heading", children: [
        /* @__PURE__ */ jsxs("header", { children: [
          /* @__PURE__ */ jsx("h2", { id: "workspaces-heading", children: "Find your workspace" }),
          /* @__PURE__ */ jsx("p", { children: "Choose a role to try Rollcall with a demo account." })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "workspace-links", children: roles.map(({ role, title, description, icon: Icon }) => /* @__PURE__ */ jsxs(Link, { className: "workspace-link", to: `/login?role=${role}`, children: [
          /* @__PURE__ */ jsx("span", { className: `workspace-icon ${role}`, children: /* @__PURE__ */ jsx(Icon, { size: 22, strokeWidth: 1.75 }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h3", { children: title }),
            /* @__PURE__ */ jsx("p", { children: description })
          ] }),
          /* @__PURE__ */ jsx(ArrowUpRight, { size: 18 })
        ] }, role)) })
      ] })
    ] }),
    /* @__PURE__ */ jsx("footer", { className: "public-footer", children: /* @__PURE__ */ jsxs("div", { className: "public-width", children: [
      /* @__PURE__ */ jsxs("span", { children: [
        "Rollcall \xB7 ",
        appConfig.institution
      ] }),
      /* @__PURE__ */ jsx("span", { children: "Cloud Computing \xB7 UCS531" })
    ] }) })
  ] });
}
export {
  Landing as default
};
