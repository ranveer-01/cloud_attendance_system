import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  Activity,
  BookOpen,
  Building2,
  CalendarDays,
  ChartNoAxesCombined,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  GraduationCap,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Menu,
  ScanLine,
  ShieldCheck,
  UserRound,
  UsersRound,
  X
} from "rollcall-icons";
import { Avatar, Brand } from "../components/ui.jsx";
import { appConfig } from "../config/appConfig.js";
import { useApp } from "../context/AppContext.jsx";
import { dateLabel, roleName } from "../utils/format.js";
const nav = {
  faculty: {
    Workspace: [["", "Overview", LayoutDashboard], ["courses", "My courses", BookOpen], ["students", "Students", UsersRound]],
    Attendance: [["sessions/new", "Start attendance", ScanLine], ["records", "Attendance records", ClipboardList], ["analytics", "Analytics", ChartNoAxesCombined]]
  },
  student: {
    Workspace: [["", "Overview", LayoutDashboard], ["courses", "My courses", BookOpen]],
    Attendance: [["scanner", "Scan QR code", ScanLine], ["history", "Attendance history", ClipboardList]]
  },
  admin: {
    Workspace: [["", "Overview", LayoutDashboard], ["system", "System overview", Activity]],
    Management: [
      ["students", "Students", GraduationCap],
      ["faculty", "Faculty", UsersRound],
      ["courses", "Courses", BookOpen],
      ["enrollments", "Enrollments", ListChecks],
      ["accounts", "User accounts", ShieldCheck]
    ]
  }
};
function DashboardLayout() {
  const { user, logout } = useApp();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [drawer, setDrawer] = useState(false);
  const account = useRef(null);
  const navButton = useRef(null);
  const closeButton = useRef(null);
  const root = `/${user.role}`;
  const groups = Object.entries(nav[user.role]);
  const links = groups.flatMap(([, section]) => section);
  const profile = pathname === `${root}/profile`;
  const route = pathname.slice(root.length + 1);
  const page = profile && "My profile" || links.find(([path]) => path && (route === path || route.startsWith(`${path}/`)))?.[1] || route.startsWith("sessions/") && "Attendance session" || "Overview";
  useEffect(() => {
    if (account.current) account.current.open = false;
    window.scrollTo(0, 0);
  }, [pathname]);
  useEffect(() => {
    document.title = `${page} \xB7 Rollcall`;
    return () => {
      document.title = "Rollcall \xB7 University Attendance";
    };
  }, [page]);
  useEffect(() => {
    if (drawer) closeButton.current?.focus();
  }, [drawer]);
  useEffect(() => {
    function close(event) {
      if (event.type === "keydown" && event.key === "Escape") {
        if (drawer) {
          setDrawer(false);
          navButton.current?.focus();
        }
        if (account.current) account.current.open = false;
      }
      if (event.type === "pointerdown" && !account.current?.contains(event.target) && account.current) account.current.open = false;
    }
    window.addEventListener("keydown", close);
    window.addEventListener("pointerdown", close);
    return () => {
      window.removeEventListener("keydown", close);
      window.removeEventListener("pointerdown", close);
    };
  }, [drawer]);
  async function signOut() {
    await logout();
    navigate("/login");
  }
  return /* @__PURE__ */ jsxs("div", { className: `app-shell role-${user.role}`, children: [
    /* @__PURE__ */ jsx("a", { className: "skip-link", href: "#main-content", children: "Skip to content" }),
    drawer && /* @__PURE__ */ jsx("button", { type: "button", tabIndex: -1, className: "nav-backdrop", "aria-label": "Close navigation", onClick: () => setDrawer(false) }),
    /* @__PURE__ */ jsxs("aside", { id: "workspace-navigation", className: `sidebar ${drawer ? "sidebar-open" : ""}`, children: [
      /* @__PURE__ */ jsxs("div", { className: "sidebar-brand", children: [
        /* @__PURE__ */ jsx(Brand, { to: root, subtitle: "UNIVERSITY ATTENDANCE" }),
        /* @__PURE__ */ jsx("button", { ref: closeButton, className: "icon-button mobile-close", "aria-label": "Close navigation", onClick: () => {
          setDrawer(false);
          navButton.current?.focus();
        }, children: /* @__PURE__ */ jsx(X, { size: 20 }) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "sidebar-campus", children: [
        /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx(Building2, { size: 19 }) }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("strong", { children: appConfig.institution }),
          /* @__PURE__ */ jsxs("small", { children: [
            roleName[user.role],
            " workspace"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("nav", { "aria-label": "Workspace navigation", children: groups.map(([title, items]) => /* @__PURE__ */ jsxs("div", { className: "nav-group", children: [
        /* @__PURE__ */ jsx("p", { children: title }),
        items.map(([path, label, Icon]) => /* @__PURE__ */ jsxs(
          NavLink,
          {
            end: !path,
            to: path ? `${root}/${path}` : root,
            onClick: () => setDrawer(false),
            className: ({ isActive }) => `nav-link ${isActive || path === "sessions/new" && /^sessions\/(?!new$)/.test(route) ? "active" : ""}`,
            children: [
              /* @__PURE__ */ jsx(Icon, { size: 18, strokeWidth: 1.75 }),
              /* @__PURE__ */ jsx("span", { children: label })
            ]
          },
          label
        ))
      ] }, title)) }),
      /* @__PURE__ */ jsxs("footer", { className: "sidebar-footer", children: [
        /* @__PURE__ */ jsxs(NavLink, { to: `${root}/profile`, onClick: () => setDrawer(false), className: ({ isActive }) => `nav-link ${isActive ? "active" : ""}`, children: [
          /* @__PURE__ */ jsx(UserRound, { size: 18 }),
          "My profile"
        ] }),
        appConfig.dataProvider === "LOCAL" && /* @__PURE__ */ jsxs("div", { className: "sidebar-demo", children: [
          /* @__PURE__ */ jsx("i", {}),
          " Local demo"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "workspace-main", children: [
      /* @__PURE__ */ jsxs("header", { className: "topbar", children: [
        /* @__PURE__ */ jsxs("div", { className: "topbar-left", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              ref: navButton,
              className: "icon-button mobile-menu",
              "aria-label": "Open navigation",
              "aria-expanded": drawer,
              "aria-controls": "workspace-navigation",
              onClick: () => setDrawer(!drawer),
              children: /* @__PURE__ */ jsx(Menu, { size: 23 })
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "breadcrumb", children: [
            /* @__PURE__ */ jsx(Link, { to: root, children: roleName[user.role] }),
            /* @__PURE__ */ jsx(ChevronRight, { size: 13 }),
            /* @__PURE__ */ jsx("span", { children: page })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "topbar-right", children: [
          /* @__PURE__ */ jsxs("div", { className: "topbar-date", children: [
            /* @__PURE__ */ jsx(CalendarDays, { size: 15 }),
            dateLabel(/* @__PURE__ */ new Date(), { weekday: "short", day: "numeric", month: "short" })
          ] }),
          /* @__PURE__ */ jsxs("details", { className: "account-menu", ref: account, children: [
            /* @__PURE__ */ jsxs("summary", { children: [
              /* @__PURE__ */ jsx(Avatar, { name: user.name, tone: user.role }),
              /* @__PURE__ */ jsxs("span", { className: "account-name", children: [
                /* @__PURE__ */ jsx("strong", { children: user.name }),
                /* @__PURE__ */ jsx("small", { children: roleName[user.role] })
              ] }),
              /* @__PURE__ */ jsx(ChevronDown, { size: 14 })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "account-dropdown", children: [
              /* @__PURE__ */ jsxs(Link, { to: `${root}/profile`, onClick: () => {
                account.current.open = false;
              }, children: [
                /* @__PURE__ */ jsx(UserRound, { size: 16 }),
                " My profile"
              ] }),
              /* @__PURE__ */ jsxs(Link, { to: "/login", onClick: () => {
                account.current.open = false;
              }, children: [
                /* @__PURE__ */ jsx(UsersRound, { size: 16 }),
                " Switch account"
              ] }),
              /* @__PURE__ */ jsxs("button", { onClick: signOut, children: [
                /* @__PURE__ */ jsx(LogOut, { size: 16 }),
                " Sign out"
              ] })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("main", { id: "main-content", className: "workspace-content", children: /* @__PURE__ */ jsx(Outlet, {}) })
    ] })
  ] });
}
export {
  DashboardLayout as default
};
