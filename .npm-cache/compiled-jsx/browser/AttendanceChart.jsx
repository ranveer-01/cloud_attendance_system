import { jsx, jsxs } from "react/jsx-runtime";
import { useId } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { percent } from "../utils/format.js";
function AttendanceChart({ points }) {
  const fill = useId();
  return /* @__PURE__ */ jsx("div", { className: "chart-height", role: "group", "aria-label": "Weekly attendance trend", children: /* @__PURE__ */ jsx(ResponsiveContainer, { width: "100%", height: "100%", minWidth: 0, minHeight: 160, children: /* @__PURE__ */ jsxs(AreaChart, { data: points, margin: { top: 10, right: 13, bottom: 3, left: 0 }, children: [
    /* @__PURE__ */ jsx("defs", { children: /* @__PURE__ */ jsxs("linearGradient", { id: fill, x1: "0", y1: "0", x2: "0", y2: "1", children: [
      /* @__PURE__ */ jsx("stop", { offset: "0%", stopColor: "#ddeae9" }),
      /* @__PURE__ */ jsx("stop", { offset: "100%", stopColor: "#f7faf9" })
    ] }) }),
    /* @__PURE__ */ jsx(CartesianGrid, { stroke: "#e7ebe9", vertical: false, strokeDasharray: "4 4" }),
    /* @__PURE__ */ jsx(
      XAxis,
      {
        dataKey: "label",
        tickLine: false,
        axisLine: false,
        tickMargin: 8,
        height: 32,
        padding: { left: 18, right: 18 },
        interval: "preserveStartEnd",
        minTickGap: 12,
        tick: { fill: "#596b7b", fontSize: 11 }
      }
    ),
    /* @__PURE__ */ jsx(
      YAxis,
      {
        domain: [0, 100],
        ticks: [0, 25, 50, 75, 100],
        tickLine: false,
        axisLine: false,
        width: 42,
        tickFormatter: percent,
        tick: { fill: "#596b7b", fontSize: 11 }
      }
    ),
    /* @__PURE__ */ jsx(Tooltip, { formatter: (value) => [percent(value), "Attendance"] }),
    /* @__PURE__ */ jsx(
      Area,
      {
        type: "monotone",
        dataKey: "rate",
        stroke: "#306a64",
        strokeWidth: 2.5,
        fill: `url(#${fill})`,
        isAnimationActive: false,
        dot: { r: 3, fill: "#306a64", stroke: "#fff" }
      }
    )
  ] }) }) });
}
export {
  AttendanceChart as default
};
