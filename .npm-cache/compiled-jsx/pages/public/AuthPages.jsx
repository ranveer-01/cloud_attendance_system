import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, Eye, EyeOff, GraduationCap, ShieldCheck } from "rollcall-icons";
import { Alert, Brand, Button, TextField } from "../../components/ui.jsx";
import { useApp } from "../../context/AppContext.jsx";
import { useAction } from "../../hooks/useAction.js";
import { authService } from "../../services/authService.js";
import { roleName } from "../../utils/format.js";
const icons = { faculty: BookOpen, student: GraduationCap, admin: ShieldCheck };
function AuthFrame({ title, description, children }) {
  return /* @__PURE__ */ jsxs("div", { className: "auth-page", children: [
    /* @__PURE__ */ jsx("header", { className: "public-header", children: /* @__PURE__ */ jsxs("div", { className: "public-width public-nav", children: [
      /* @__PURE__ */ jsx(Brand, {}),
      /* @__PURE__ */ jsxs(Link, { className: "text-link", to: "/", children: [
        /* @__PURE__ */ jsx(ArrowLeft, { size: 15 }),
        " Back to home"
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs("main", { className: "auth-main", children: [
      /* @__PURE__ */ jsxs("aside", { className: "auth-aside", children: [
        /* @__PURE__ */ jsx("div", { className: "auth-aside-mark", children: /* @__PURE__ */ jsx("img", { src: "/rollcall.svg", alt: "" }) }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { children: "THAPAR UNIVERSITY" }),
          /* @__PURE__ */ jsxs("strong", { children: [
            "University",
            /* @__PURE__ */ jsx("br", {}),
            "attendance"
          ] }),
          /* @__PURE__ */ jsx("span", { children: "Cloud Computing \xB7 UCS531" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "auth-content", children: [
        /* @__PURE__ */ jsx("h1", { children: title }),
        /* @__PURE__ */ jsx("p", { children: description }),
        children
      ] })
    ] })
  ] });
}
function Login() {
  const { login, user } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [params] = useSearchParams();
  const role = params.get("role");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [options, setOptions] = useState([]);
  const [roleHint, setRoleHint] = useState("");
  const action = useAction();
  useEffect(() => {
    let active = true;
    authService.demoOptions().then((items) => {
      if (!active) return;
      setOptions(items);
      const selected = items.find((option) => option.role === role);
      if (selected) {
        setEmail(selected.email);
        setPassword(selected.password);
        setRoleHint(role);
      }
    }).catch(() => {
    });
    return () => {
      active = false;
    };
  }, [role]);
  async function submit(event) {
    event.preventDefault();
    const completed = await action.run(() => login({ email, password }), "", { changesData: false });
    if (completed) {
      const role2 = completed.result.role;
      const returnTo = location.state?.role === role2 ? location.state.returnTo : null;
      navigate(returnTo || `/${role2}`, { replace: true });
    }
  }
  return /* @__PURE__ */ jsxs(AuthFrame, { title: "Sign in to Rollcall", description: "Use your account to open your attendance workspace.", children: [
    /* @__PURE__ */ jsxs("form", { className: "form-stack auth-form", onSubmit: submit, children: [
      /* @__PURE__ */ jsx(Alert, { children: action.error }),
      /* @__PURE__ */ jsx(
        TextField,
        {
          label: "Email address",
          value: email,
          type: "email",
          autoComplete: "username",
          placeholder: "you@example.edu",
          required: true,
          onChange: (event) => {
            setEmail(event.target.value);
            setRoleHint("");
          }
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "password-field", children: [
        /* @__PURE__ */ jsx(
          TextField,
          {
            label: "Password",
            type: show ? "text" : "password",
            value: password,
            autoComplete: "current-password",
            required: true,
            onChange: (event) => {
              setPassword(event.target.value);
              setRoleHint("");
            }
          }
        ),
        /* @__PURE__ */ jsx("button", { type: "button", className: "icon-button", "aria-label": show ? "Hide password" : "Show password", onClick: () => setShow(!show), children: show ? /* @__PURE__ */ jsx(EyeOff, { size: 17 }) : /* @__PURE__ */ jsx(Eye, { size: 17 }) })
      ] }),
      /* @__PURE__ */ jsx(Link, { className: "auth-reset", to: "/forgot-password", children: "Forgot password?" }),
      /* @__PURE__ */ jsx(Button, { type: "submit", icon: ArrowRight, disabled: action.busy, children: "Sign in" })
    ] }),
    options.length > 0 && /* @__PURE__ */ jsxs("div", { className: "demo-options", children: [
      /* @__PURE__ */ jsx("h2", { children: "Try a demo account" }),
      /* @__PURE__ */ jsx("div", { children: options.map((option) => {
        const Icon = icons[option.role];
        return /* @__PURE__ */ jsxs(
          "button",
          {
            type: "button",
            className: roleHint === option.role ? "selected" : "",
            "aria-pressed": roleHint === option.role,
            onClick: () => {
              setEmail(option.email);
              setPassword(option.password);
              setRoleHint(option.role);
              action.clear();
            },
            children: [
              /* @__PURE__ */ jsx(Icon, { size: 17 }),
              option.role === "admin" ? "Admin" : roleName[option.role]
            ]
          },
          option.role
        );
      }) })
    ] }),
    user && /* @__PURE__ */ jsxs("p", { className: "auth-current", children: [
      "Signed in as ",
      user.name,
      ". ",
      /* @__PURE__ */ jsx(Link, { to: `/${user.role}`, children: "Return to dashboard" })
    ] })
  ] });
}
function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [reset, setReset] = useState(null);
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [finished, setFinished] = useState(false);
  const action = useAction();
  async function submit(event) {
    event.preventDefault();
    if (!reset) {
      const completed2 = await action.run(() => authService.requestPasswordReset(email), "", { changesData: false });
      if (completed2) {
        setReset(completed2.result);
        setCode(completed2.result.demoCode ?? "");
      }
      return;
    }
    const completed = await action.run(() => authService.resetPassword({ email, code, password }), "", { changesData: false });
    if (completed) setFinished(true);
  }
  return /* @__PURE__ */ jsxs(
    AuthFrame,
    {
      title: finished ? "Password updated" : "Reset your password",
      description: finished ? "Sign in with your new password to continue." : "Enter your account email to request a password reset.",
      children: [
        !finished && /* @__PURE__ */ jsxs("form", { className: "form-stack auth-form", onSubmit: submit, children: [
          /* @__PURE__ */ jsx(Alert, { children: action.error }),
          reset?.demoCode && /* @__PURE__ */ jsx(Alert, { tone: "info", children: "This demo displays your reset code here. No email is sent." }),
          /* @__PURE__ */ jsx(
            TextField,
            {
              label: "Email address",
              type: "email",
              value: email,
              autoComplete: "email",
              required: true,
              readOnly: Boolean(reset),
              onChange: (event) => setEmail(event.target.value)
            }
          ),
          reset && /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsx(TextField, { label: "Reset code", value: code, required: true, onChange: (event) => setCode(event.target.value) }),
            /* @__PURE__ */ jsx(
              TextField,
              {
                label: "New password",
                type: "password",
                value: password,
                autoComplete: "new-password",
                required: true,
                minLength: 8,
                onChange: (event) => setPassword(event.target.value),
                help: "Use at least eight characters."
              }
            )
          ] }),
          /* @__PURE__ */ jsx(Button, { type: "submit", icon: ArrowRight, disabled: action.busy, children: reset ? "Update password" : "Request reset code" })
        ] }),
        /* @__PURE__ */ jsxs(Link, { className: "text-link auth-back", to: "/login", children: [
          /* @__PURE__ */ jsx(ArrowLeft, { size: 15 }),
          " Back to sign in"
        ] })
      ]
    }
  );
}
export {
  ForgotPassword,
  Login
};
