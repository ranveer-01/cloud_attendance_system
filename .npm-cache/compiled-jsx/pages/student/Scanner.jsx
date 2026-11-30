import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Camera, Check, QrCode, ScanLine, Square } from "rollcall-icons";
import { startDecoder } from "rollcall-decoder";
import { Alert, Badge, Button, PageIntro, Panel, TextField } from "../../components/ui.jsx";
import { useApp } from "../../context/AppContext.jsx";
import { useAction } from "../../hooks/useAction.js";
import { attendanceService } from "../../services/attendanceService.js";
import { dateLabel, timeLabel } from "../../utils/format.js";
function CameraScanner({ enabled, onScan, onError, onReady }) {
  const video = useRef(null);
  const callbacks = useRef({ onScan, onError, onReady });
  callbacks.current = { onScan, onError, onReady };
  useEffect(() => {
    if (!enabled) return;
    let shutdown;
    let active = true;
    let scanned = false;
    startDecoder(video.current, (value) => {
      if (active && !scanned) {
        scanned = true;
        callbacks.current.onScan(value);
      }
    }).then((stop) => {
      if (!active) stop();
      else {
        shutdown = stop;
        callbacks.current.onReady();
      }
    }).catch((error) => {
      if (active) callbacks.current.onError(error);
    });
    return () => {
      active = false;
      shutdown?.();
    };
  }, [enabled]);
  return /* @__PURE__ */ jsx("video", { ref: video, muted: true, playsInline: true, className: enabled ? "camera-video visible" : "camera-video", "aria-hidden": "true" });
}
function cameraMessage(error) {
  if (error?.name === "NotAllowedError" || /denied|permission/i.test(String(error))) {
    return "Camera access was denied. Allow camera access in your browser or enter the session code.";
  }
  if (error?.name === "NotFoundError" || /camera not found/i.test(String(error))) {
    return "No camera was found. Enter the session code to continue.";
  }
  if (/session code/.test(error?.message ?? "")) return error.message;
  return "The camera could not start. Try again or enter the session code.";
}
function Scanner() {
  const { user } = useApp();
  const [code, setCode] = useState("");
  const [camera, setCamera] = useState("off");
  const [cameraError, setCameraError] = useState("");
  const [preview, setPreview] = useState(null);
  const [record, setRecord] = useState(null);
  const action = useAction();
  async function checkCode(value, method) {
    setCamera("off");
    setCode(value);
    const completed = await action.run(() => attendanceService.preview(user, value), "", { changesData: false });
    if (completed) setPreview({ ...completed.result, code: value, method });
  }
  async function confirm() {
    const completed = await action.run(
      () => attendanceService.confirm(user, { code: preview.code, method: preview.method }),
      "Attendance confirmed."
    );
    if (completed) setRecord(completed.result);
  }
  function reset() {
    action.clear();
    setCode("");
    setPreview(null);
    setRecord(null);
    setCameraError("");
  }
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(PageIntro, { title: "Scan QR code", description: "Check in with the QR code or session code shared by your instructor." }),
    /* @__PURE__ */ jsxs("div", { className: "task-grid scanner-grid", children: [
      /* @__PURE__ */ jsx(Panel, { title: "Camera scanner", description: "Position the attendance QR code in the frame.", children: /* @__PURE__ */ jsxs("div", { className: "scanner-content", children: [
        /* @__PURE__ */ jsxs("div", { className: "camera-frame", children: [
          /* @__PURE__ */ jsx(
            CameraScanner,
            {
              enabled: camera !== "off",
              onScan: (value) => checkCode(value, "qr"),
              onReady: () => setCamera("on"),
              onError: (error) => {
                setCamera("off");
                setCameraError(cameraMessage(error));
              }
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "camera-target", "aria-hidden": "true", children: [
            /* @__PURE__ */ jsx("i", {}),
            /* @__PURE__ */ jsx("i", {}),
            /* @__PURE__ */ jsx("i", {}),
            /* @__PURE__ */ jsx("i", {}),
            camera !== "on" && /* @__PURE__ */ jsx(ScanLine, { size: 47, strokeWidth: 1.25 })
          ] }),
          camera === "on" && /* @__PURE__ */ jsxs("span", { className: "camera-live", children: [
            /* @__PURE__ */ jsx("i", {}),
            " Camera on"
          ] })
        ] }),
        /* @__PURE__ */ jsx(Alert, { children: cameraError }),
        camera === "off" ? /* @__PURE__ */ jsx(Button, { icon: Camera, disabled: Boolean(preview) || action.busy, onClick: () => {
          setCameraError("");
          action.clear();
          setCamera("starting");
        }, children: "Enable camera" }) : /* @__PURE__ */ jsx(Button, { icon: Square, variant: "secondary", onClick: () => setCamera("off"), children: camera === "starting" ? "Cancel camera request" : "Stop camera" })
      ] }) }),
      /* @__PURE__ */ jsx(
        Panel,
        {
          className: "task-note scanner-side",
          title: record ? "Attendance recorded" : preview ? "Confirm attendance" : "Enter a session code",
          description: !preview ? "Use the code shown beneath your instructor\u2019s QR code." : void 0,
          children: record ? /* @__PURE__ */ jsxs("div", { className: "scanner-form", children: [
            /* @__PURE__ */ jsx("div", { className: "confirmation-mark", children: /* @__PURE__ */ jsx(Check, { size: 27 }) }),
            /* @__PURE__ */ jsxs("p", { children: [
              /* @__PURE__ */ jsx("strong", { children: preview.course }),
              /* @__PURE__ */ jsx("br", {}),
              preview.title,
              " \xB7 ",
              timeLabel(record.markedAt)
            ] }),
            /* @__PURE__ */ jsx(Button, { to: `/student/history/${record.sessionId}`, icon: ArrowRight, children: "View attendance record" }),
            /* @__PURE__ */ jsx("button", { className: "plain-button", onClick: reset, children: "Check in to another class" })
          ] }) : preview ? /* @__PURE__ */ jsxs("div", { className: "scanner-form", children: [
            /* @__PURE__ */ jsx(Alert, { children: action.error }),
            /* @__PURE__ */ jsx(Badge, { tone: "blue", children: preview.courseCode }),
            /* @__PURE__ */ jsx("h3", { children: preview.course }),
            /* @__PURE__ */ jsxs("p", { children: [
              preview.title,
              " \xB7 ",
              dateLabel(preview.startedAt),
              " at ",
              timeLabel(preview.startedAt)
            ] }),
            /* @__PURE__ */ jsx(Button, { icon: Check, onClick: confirm, disabled: action.busy, children: "Confirm attendance" }),
            /* @__PURE__ */ jsx("button", { className: "plain-button", onClick: reset, disabled: action.busy, children: "Use a different code" })
          ] }) : /* @__PURE__ */ jsxs("form", { className: "form-stack scanner-form", onSubmit: (event) => {
            event.preventDefault();
            checkCode(code, "manual");
          }, children: [
            /* @__PURE__ */ jsx(Alert, { children: action.error }),
            /* @__PURE__ */ jsx(
              TextField,
              {
                label: "Session code",
                value: code,
                required: true,
                maxLength: 32,
                autoComplete: "off",
                autoCapitalize: "characters",
                spellCheck: false,
                placeholder: "RC-XXXXX-XXXXX",
                onChange: (event) => setCode(event.target.value.toUpperCase())
              }
            ),
            /* @__PURE__ */ jsx(Button, { type: "submit", icon: QrCode, disabled: action.busy, children: "Check session code" })
          ] })
        }
      )
    ] }),
    /* @__PURE__ */ jsx("div", { className: "spaced-panel", children: /* @__PURE__ */ jsx(Alert, { tone: "info", children: "Local demo. For a faculty-to-student test, open both workspaces in separate tabs of the same browser profile." }) })
  ] });
}
export {
  Scanner as default
};
