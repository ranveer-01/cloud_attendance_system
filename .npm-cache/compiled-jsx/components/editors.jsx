import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { useApp } from "../context/AppContext.jsx";
import { useAction } from "../hooks/useAction.js";
import { courseService } from "../services/courseService.js";
import { userService } from "../services/userService.js";
import { roleName } from "../utils/format.js";
import { Alert, Button, Dialog, SelectField, TextField } from "./ui.jsx";
function valuesOf(event) {
  event.preventDefault();
  return Object.fromEntries(new FormData(event.currentTarget));
}
function DialogControls({ busy, invalid = false, close, label }) {
  return /* @__PURE__ */ jsxs("footer", { className: "dialog-controls", children: [
    /* @__PURE__ */ jsx(Button, { variant: "secondary", onClick: close, disabled: busy, children: "Cancel" }),
    /* @__PURE__ */ jsx(Button, { type: "submit", disabled: busy || invalid, children: label })
  ] });
}
function CourseEditor({ course, faculty, onClose }) {
  const { user } = useApp();
  const action = useAction();
  async function save(event) {
    const input = valuesOf(event);
    const completed = await action.run(
      () => courseService.save(user, { ...input, id: course?.id }),
      course ? "Course updated." : "Course created."
    );
    if (completed) onClose();
  }
  return /* @__PURE__ */ jsx(
    Dialog,
    {
      title: course ? "Edit course" : "Add a course",
      description: "Set the course information used in schedules and attendance reports.",
      onClose,
      busy: action.busy,
      children: /* @__PURE__ */ jsxs("form", { onSubmit: save, className: "form-stack", children: [
        /* @__PURE__ */ jsx(Alert, { children: action.error }),
        /* @__PURE__ */ jsxs("div", { className: "form-grid", children: [
          /* @__PURE__ */ jsx(TextField, { label: "Course code", name: "code", defaultValue: course?.code, placeholder: "UCS531", required: true, autoFocus: true }),
          /* @__PURE__ */ jsx(TextField, { label: "Section", name: "section", defaultValue: course?.section, placeholder: "COE 4A", required: true }),
          /* @__PURE__ */ jsx(TextField, { label: "Course name", name: "title", className: "field-wide", defaultValue: course?.title, required: true }),
          /* @__PURE__ */ jsx(TextField, { label: "Department", name: "department", className: "field-wide", defaultValue: course?.department ?? (user.role === "faculty" ? user.department : ""), required: true }),
          /* @__PURE__ */ jsx(TextField, { label: "Semester", name: "term", defaultValue: course?.term, placeholder: "Odd semester", required: true }),
          /* @__PURE__ */ jsx(TextField, { label: "Location", name: "location", defaultValue: course?.location }),
          user.role === "admin" && /* @__PURE__ */ jsxs(SelectField, { label: "Faculty member", name: "facultyId", className: "field-wide", required: true, defaultValue: course?.facultyId ?? "", children: [
            /* @__PURE__ */ jsx("option", { value: "", children: "Select a faculty member" }),
            faculty.filter((person) => person.active || person.id === course?.facultyId).map((person) => /* @__PURE__ */ jsxs("option", { value: person.id, children: [
              person.name,
              person.active ? "" : " (inactive)"
            ] }, person.id))
          ] }),
          /* @__PURE__ */ jsxs("label", { className: "field field-wide", children: [
            /* @__PURE__ */ jsx("span", { children: "Description" }),
            /* @__PURE__ */ jsx("textarea", { name: "description", rows: 3, defaultValue: course?.description })
          ] })
        ] }),
        /* @__PURE__ */ jsx(DialogControls, { busy: action.busy, close: onClose, label: "Save course" })
      ] })
    }
  );
}
function EnrollmentEditor({ courses, students, enrollments, initialCourse, onClose }) {
  const { user } = useApp();
  const [courseId, setCourseId] = useState(initialCourse ?? "");
  const [studentId, setStudentId] = useState("");
  const action = useAction();
  const enrolled = new Set(enrollments.filter((row) => row.active && row.courseId === courseId).map((row) => row.studentId));
  const available = students.filter((student) => student.active && !enrolled.has(student.id)).sort((a, b) => a.name.localeCompare(b.name));
  async function save(event) {
    event.preventDefault();
    const completed = await action.run(() => courseService.enroll(user, { courseId, studentId }), "Student enrolled.");
    if (completed) onClose();
  }
  return /* @__PURE__ */ jsx(Dialog, { title: "Add enrollment", description: "Add an active student to the course roster.", onClose, busy: action.busy, children: /* @__PURE__ */ jsxs("form", { className: "form-stack", onSubmit: save, children: [
    /* @__PURE__ */ jsx(Alert, { children: action.error }),
    /* @__PURE__ */ jsxs(SelectField, { label: "Course", required: true, value: courseId, autoFocus: true, onChange: (event) => {
      setCourseId(event.target.value);
      setStudentId("");
    }, children: [
      /* @__PURE__ */ jsx("option", { value: "", children: "Select a course" }),
      courses.map((course) => /* @__PURE__ */ jsxs("option", { value: course.id, children: [
        course.code,
        " \xB7 ",
        course.title,
        " (",
        course.section,
        ")"
      ] }, course.id))
    ] }),
    /* @__PURE__ */ jsxs(SelectField, { label: "Student", required: true, disabled: !courseId, value: studentId, onChange: (event) => setStudentId(event.target.value), children: [
      /* @__PURE__ */ jsx("option", { value: "", children: !courseId || available.length ? "Select a student" : "All active students are enrolled" }),
      available.map((student) => /* @__PURE__ */ jsxs("option", { value: student.id, children: [
        student.name,
        " \xB7 ",
        student.reference
      ] }, student.id))
    ] }),
    /* @__PURE__ */ jsx(DialogControls, { busy: action.busy, invalid: !courseId || !studentId || !available.length, close: onClose, label: "Enroll student" })
  ] }) });
}
function UserEditor({ account, initialRole, onClose }) {
  const { user } = useApp();
  const action = useAction();
  const [role, setRole] = useState(account?.role ?? initialRole ?? "student");
  async function save(event) {
    const input = valuesOf(event);
    const completed = await action.run(
      () => userService.save(user, { ...input, id: account?.id, role }),
      account ? "Account updated." : "Account created."
    );
    if (completed) onClose();
  }
  return /* @__PURE__ */ jsx(
    Dialog,
    {
      title: account ? "Edit account" : `Add ${initialRole ? roleName[initialRole].toLowerCase() : "account"}`,
      description: "Manage profile information and demo sign-in credentials.",
      onClose,
      busy: action.busy,
      children: /* @__PURE__ */ jsxs("form", { className: "form-stack", onSubmit: save, children: [
        /* @__PURE__ */ jsx(Alert, { children: action.error }),
        /* @__PURE__ */ jsxs("div", { className: "form-grid", children: [
          /* @__PURE__ */ jsx(TextField, { label: "Full name", className: "field-wide", name: "name", defaultValue: account?.name, required: true, autoFocus: true }),
          /* @__PURE__ */ jsx(TextField, { label: "Email address", className: "field-wide", name: "email", type: "email", defaultValue: account?.email, required: true }),
          /* @__PURE__ */ jsx(SelectField, { label: "Role", value: role, disabled: Boolean(account || initialRole), onChange: (event) => setRole(event.target.value), children: Object.entries(roleName).map(([id, name]) => /* @__PURE__ */ jsx("option", { value: id, children: name }, id)) }),
          /* @__PURE__ */ jsx(TextField, { label: role === "student" ? "Roll number" : "Staff ID", name: "reference", defaultValue: account?.reference, required: true }),
          /* @__PURE__ */ jsx(
            TextField,
            {
              label: role === "student" ? "Programme" : "Department",
              className: "field-wide",
              name: "department",
              defaultValue: account?.department,
              required: true
            }
          ),
          /* @__PURE__ */ jsx(
            TextField,
            {
              label: account ? "New password (optional)" : "Temporary password",
              className: "field-wide",
              name: "password",
              type: "password",
              autoComplete: "new-password",
              required: !account,
              minLength: 8,
              help: "Use at least eight characters."
            }
          )
        ] }),
        /* @__PURE__ */ jsx(DialogControls, { busy: action.busy, close: onClose, label: "Save account" })
      ] })
    }
  );
}
function ConfirmDialog({ title, description, label, onClose, onConfirm, success, destructive = true }) {
  const action = useAction();
  async function confirm() {
    if (await action.run(onConfirm, success)) onClose();
  }
  return /* @__PURE__ */ jsxs(Dialog, { title, description, onClose, busy: action.busy, children: [
    /* @__PURE__ */ jsx(Alert, { children: action.error }),
    /* @__PURE__ */ jsxs("footer", { className: "dialog-controls", children: [
      /* @__PURE__ */ jsx(Button, { variant: "secondary", disabled: action.busy, onClick: onClose, children: "Cancel" }),
      /* @__PURE__ */ jsx(Button, { variant: destructive ? "danger" : "primary", disabled: action.busy, onClick: confirm, children: label })
    ] })
  ] });
}
export {
  ConfirmDialog,
  CourseEditor,
  EnrollmentEditor,
  UserEditor
};
