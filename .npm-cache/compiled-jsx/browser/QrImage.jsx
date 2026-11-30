import { jsx } from "react/jsx-runtime";
import { QRCodeCanvas } from "qrcode.react";
function QrImage({ value, size = 208 }) {
  return /* @__PURE__ */ jsx(
    QRCodeCanvas,
    {
      value,
      size,
      bgColor: "#ffffff",
      fgColor: "#172b4d",
      marginSize: 4,
      level: "M",
      role: "img",
      "aria-label": "Attendance QR code"
    }
  );
}
export {
  QrImage as default
};
