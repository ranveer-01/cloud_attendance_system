import { jsx } from "react/jsx-runtime";
/*! QR Code for JavaScript, Copyright (c) 2009 Kazuhiko Arase, MIT. See /third-party-licenses.txt. */
import { useEffect, useMemo, useRef } from "react";
import QRCode from "./qr-encoder/index.js";
import levels from "./qr-encoder/QRErrorCorrectLevel.js";
function QrImage({ value, size = 208 }) {
  const canvas = useRef(null);
  const matrix = useMemo(() => {
    const code = new QRCode(-1, levels.M);
    code.addData(value);
    code.make();
    return code.modules;
  }, [value]);
  useEffect(() => {
    const context = canvas.current.getContext("2d");
    const scale = Math.floor(size / (matrix.length + 8));
    const offset = Math.floor((size - scale * matrix.length) / 2);
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, size, size);
    context.fillStyle = "#172b4d";
    matrix.forEach((row, y) => row.forEach((dark, x) => {
      if (dark) context.fillRect(offset + x * scale, offset + y * scale, scale, scale);
    }));
  }, [matrix, size]);
  return /* @__PURE__ */ jsx("canvas", { ref: canvas, width: size, height: size, role: "img", "aria-label": "Attendance QR code" });
}
export {
  QrImage as default
};
