import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Mail, UserRound } from "rollcall-icons";
import { useApp } from "../context/AppContext.jsx";
import { Avatar, Alert, Button, PageIntro, Panel, TextField } from "../components/ui.jsx";
import { useAction } from "../hooks/useAction.js";
import { userService } from "../services/userService.js";
import { roleName } from "../utils/format.js";
function Profile() {
  const { user } = useApp();
  const action = useAction();
  async function save(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const input = Object.fromEntries(new FormData(form));
    const completed = await action.run(() => userService.updateProfile(user, input), "Profile updated.");
    if (completed) form.elements.password.value = "";
  }
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(PageIntro, { title: "My profile", description: "Manage your account information and sign-in credentials." }),
    /* @__PURE__ */ jsxs("div", { className: "profile-grid", children: [
      /* @__PURE__ */ jsxs(Panel, { className: "profile-identity", children: [
        /* @__PURE__ */ jsx(Avatar, { name: user.name, tone: user.role, large: true }),
        /* @__PURE__ */ jsx("h2", { children: user.name }),
        /* @__PURE__ */ jsx("p", { children: roleName[user.role] }),
        /* @__PURE__ */ jsxs("dl", { className: "definition-list", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("dt", { children: user.role === "student" ? "Roll number" : "Staff ID" }),
            /* @__PURE__ */ jsx("dd", { children: user.reference })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("dt", { children: user.role === "student" ? "Programme" : "Department" }),
            /* @__PURE__ */ jsx("dd", { children: user.department })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("dt", { children: "Email address" }),
            /* @__PURE__ */ jsxs("dd", { children: [
              /* @__PURE__ */ jsx(Mail, { size: 15 }),
              " ",
              user.email
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx(Panel, { title: "Account settings", description: "Update the details displayed in your workspace.", children: /* @__PURE__ */ jsxs("form", { className: "form-stack profile-form", onSubmit: save, children: [
        /* @__PURE__ */ jsx(Alert, { children: action.error }),
        /* @__PURE__ */ jsx(TextField, { label: "Full name", name: "name", defaultValue: user.name, autoComplete: "name", required: true }),
        /* @__PURE__ */ jsx(TextField, { label: "Email address", name: "email", defaultValue: user.email, autoComplete: "email", type: "email", required: true }),
        /* @__PURE__ */ jsx(TextField, { label: user.role === "student" ? "Programme" : "Department", name: "department", defaultValue: user.department, required: true }),
        /* @__PURE__ */ jsx(
          TextField,
          {
            label: "New password (optional)",
            name: "password",
            type: "password",
            autoComplete: "new-password",
            minLength: 8,
            help: "Use at least eight characters to replace your current password."
          }
        ),
        /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx(Button, { type: "submit", icon: UserRound, disabled: action.busy, children: "Save changes" }) })
      ] }, user.id) })
    ] })
  ] });
}
export {
  Profile as default
};
