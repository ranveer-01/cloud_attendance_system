import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useId, useRef } from "react";
import { Link } from "react-router-dom";
import { CircleAlert, ClipboardList, ScanLine, Search, X } from "rollcall-icons";
import { initials } from "../utils/format.js";
function Brand({ subtitle, to = "/" }) {
  return /* @__PURE__ */ jsxs(Link, { className: "brand", to, "aria-label": "Rollcall home", children: [
    /* @__PURE__ */ jsx("span", { className: "brand-symbol", children: /* @__PURE__ */ jsx(ScanLine, { size: 23, strokeWidth: 2.2 }) }),
    /* @__PURE__ */ jsxs("span", { children: [
      /* @__PURE__ */ jsxs("strong", { children: [
        "Rollcall",
        /* @__PURE__ */ jsx("span", { className: "brand-period", children: "." })
      ] }),
      subtitle && /* @__PURE__ */ jsx("small", { children: subtitle })
    ] })
  ] });
}
function Button({ to, children, icon: Icon, variant = "primary", className = "", type = "button", ...props }) {
  const classes = `button button-${variant} ${className}`;
  const content = /* @__PURE__ */ jsxs(Fragment, { children: [
    Icon && /* @__PURE__ */ jsx(Icon, { size: 17 }),
    /* @__PURE__ */ jsx("span", { children })
  ] });
  return to ? /* @__PURE__ */ jsx(Link, { to, className: classes, ...props, children: content }) : /* @__PURE__ */ jsx("button", { type, className: classes, ...props, children: content });
}
function PageIntro({ title, description, children, meta }) {
  return /* @__PURE__ */ jsxs("header", { className: "page-intro", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      meta && /* @__PURE__ */ jsx("p", { className: "eyebrow", children: meta }),
      /* @__PURE__ */ jsx("h1", { children: title }),
      description && /* @__PURE__ */ jsx("p", { children: description })
    ] }),
    children && /* @__PURE__ */ jsx("div", { className: "page-actions", children })
  ] });
}
function Panel({ title, description, action, className = "", children }) {
  return /* @__PURE__ */ jsxs("section", { className: `panel ${className}`, children: [
    (title || action) && /* @__PURE__ */ jsxs("header", { className: "panel-header", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        title && /* @__PURE__ */ jsx("h2", { children: title }),
        description && /* @__PURE__ */ jsx("p", { children: description })
      ] }),
      action
    ] }),
    children
  ] });
}
function Avatar({ name, tone = "", large = false }) {
  return /* @__PURE__ */ jsx("span", { className: `avatar ${tone} ${large ? "avatar-large" : ""}`, "aria-hidden": "true", children: initials(name) });
}
function Badge({ children, tone = "" }) {
  return /* @__PURE__ */ jsxs("span", { className: `badge ${tone}`, children: [
    /* @__PURE__ */ jsx("i", { "aria-hidden": "true" }),
    children
  ] });
}
function StatusBadge({ status }) {
  const colors = { Present: "green", Absent: "red", Completed: "gray", Pending: "amber", Open: "green", Active: "green", Inactive: "gray", Archived: "gray" };
  return /* @__PURE__ */ jsx(Badge, { tone: colors[status], children: status });
}
function Empty({ title = "Nothing here yet", description, icon: Icon = ClipboardList, children }) {
  return /* @__PURE__ */ jsxs("div", { className: "empty", children: [
    /* @__PURE__ */ jsx("span", { className: "empty-icon", children: /* @__PURE__ */ jsx(Icon, { size: 21 }) }),
    /* @__PURE__ */ jsx("h3", { children: title }),
    description && /* @__PURE__ */ jsx("p", { children: description }),
    children
  ] });
}
function Alert({ children, tone = "error" }) {
  if (!children) return null;
  return /* @__PURE__ */ jsxs("div", { className: `alert alert-${tone}`, role: tone === "error" ? "alert" : "status", children: [
    /* @__PURE__ */ jsx(CircleAlert, { size: 18 }),
    /* @__PURE__ */ jsx("div", { children })
  ] });
}
function Loading() {
  return /* @__PURE__ */ jsxs("div", { className: "loading", role: "status", "aria-label": "Loading workspace", children: [
    /* @__PURE__ */ jsx("div", { className: "skeleton skeleton-title" }),
    /* @__PURE__ */ jsx("div", { className: "skeleton skeleton-line" }),
    /* @__PURE__ */ jsx("div", { className: "skeleton-grid", children: [1, 2, 3, 4].map((value) => /* @__PURE__ */ jsx("div", { className: "skeleton" }, value)) }),
    /* @__PURE__ */ jsx("div", { className: "skeleton skeleton-panel" })
  ] });
}
function Resource({ source, children }) {
  if (source.error) return /* @__PURE__ */ jsx(Alert, { children: source.error });
  if (!source.data) return /* @__PURE__ */ jsx(Loading, {});
  return children(source.data);
}
function TextField({ label, help, className = "", ...props }) {
  return /* @__PURE__ */ jsxs("label", { className: `field ${className}`, children: [
    /* @__PURE__ */ jsx("span", { children: label }),
    /* @__PURE__ */ jsx("input", { ...props }),
    help && /* @__PURE__ */ jsx("small", { children: help })
  ] });
}
function SelectField({ label, children, className = "", ...props }) {
  return /* @__PURE__ */ jsxs("label", { className: `field ${className}`, children: [
    /* @__PURE__ */ jsx("span", { children: label }),
    /* @__PURE__ */ jsx("select", { ...props, children })
  ] });
}
function SearchField({ value, onChange, placeholder = "Search", label = placeholder }) {
  return /* @__PURE__ */ jsxs("label", { className: "search-field", children: [
    /* @__PURE__ */ jsx(Search, { size: 17 }),
    /* @__PURE__ */ jsx("span", { className: "sr-only", children: label }),
    /* @__PURE__ */ jsx("input", { type: "search", placeholder, value, onChange: (event) => onChange(event.target.value) })
  ] });
}
function DataTable({ columns, rows, empty = "No matching results", description, caption }) {
  if (!rows.length) return /* @__PURE__ */ jsx(Empty, { title: empty, description });
  return /* @__PURE__ */ jsx("div", { className: "table-scroll", tabIndex: 0, role: "region", "aria-label": caption, children: /* @__PURE__ */ jsxs("table", { children: [
    /* @__PURE__ */ jsx("caption", { className: "sr-only", children: caption }),
    /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsx("tr", { children: columns.map((column) => /* @__PURE__ */ jsx("th", { scope: "col", className: column.className, children: column.label }, column.key)) }) }),
    /* @__PURE__ */ jsx("tbody", { children: rows.map((row) => /* @__PURE__ */ jsx("tr", { children: columns.map(
      (column) => /* @__PURE__ */ jsx("td", { className: column.className, children: column.render ? column.render(row) : row[column.key] }, column.key)
    ) }, row.id)) })
  ] }) });
}
function Dialog({ title, description, onClose, children, busy = false }) {
  const dialog = useRef(null);
  const id = useId();
  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);
  return /* @__PURE__ */ jsx("dialog", { ref: dialog, className: "dialog", "aria-labelledby": id, onCancel: (event) => {
    event.preventDefault();
    if (!busy) onClose();
  }, onClick: (event) => {
    if (!busy && event.target === event.currentTarget) onClose();
  }, children: /* @__PURE__ */ jsxs("div", { className: "dialog-inner", children: [
    /* @__PURE__ */ jsxs("header", { children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h2", { id, children: title }),
        description && /* @__PURE__ */ jsx("p", { children: description })
      ] }),
      /* @__PURE__ */ jsx("button", { type: "button", className: "icon-button", "aria-label": "Close dialog", onClick: onClose, disabled: busy, children: /* @__PURE__ */ jsx(X, { size: 19 }) })
    ] }),
    children
  ] }) });
}
export {
  Alert,
  Avatar,
  Badge,
  Brand,
  Button,
  DataTable,
  Dialog,
  Empty,
  Loading,
  PageIntro,
  Panel,
  Resource,
  SearchField,
  SelectField,
  StatusBadge,
  TextField
};
