import { jsx, jsxs } from "react/jsx-runtime";
import { useId, useState } from "react";
import { percent } from "../../utils/format.js";
const ticks = [100, 75, 50, 25, 0];
const plotWidth = 600;
const plotHeight = 186;
const top = 10;
const baseline = 176;
const y = (rate) => baseline - (baseline - top) * rate / 100;
const yPercent = (rate) => y(rate) / plotHeight * 100 + "%";
function AttendanceChart({ points }) {
  const fill = useId();
  const [highlight, setHighlight] = useState(-1);
  const coordinates = points.map((point, i) => {
    const fraction = (i + 0.5) / points.length;
    return { ...point, i, x: fraction * plotWidth, left: fraction * 100 + "%" };
  });
  const activePoint = coordinates[highlight];
  const series = coordinates.reduce((segments, point) => {
    if (point.rate === null) {
      if (segments.at(-1).length) segments.push([]);
    } else segments.at(-1).push(point);
    return segments;
  }, [[]]).filter((segment) => segment.length);
  return /* @__PURE__ */ jsxs("div", { className: "chart-height offline-chart", role: "group", "aria-label": "Weekly attendance trend", children: [
    /* @__PURE__ */ jsx("div", { className: "chart-axes", children: ticks.map((tick) => /* @__PURE__ */ jsxs("span", { style: { top: yPercent(tick) }, children: [
      tick,
      "%"
    ] }, tick)) }),
    /* @__PURE__ */ jsxs("div", { className: "chart-body", children: [
      /* @__PURE__ */ jsxs("svg", { viewBox: `0 0 ${plotWidth} ${plotHeight}`, preserveAspectRatio: "none", "aria-hidden": "true", children: [
        /* @__PURE__ */ jsx("defs", { children: /* @__PURE__ */ jsxs("linearGradient", { id: fill, x2: "0", y2: "1", children: [
          /* @__PURE__ */ jsx("stop", { offset: "0%", stopColor: "#dcebe8" }),
          /* @__PURE__ */ jsx("stop", { offset: "100%", stopColor: "#f8fbfa" })
        ] }) }),
        ticks.map((tick) => /* @__PURE__ */ jsx("line", { x2: plotWidth, y1: y(tick), y2: y(tick), stroke: "#e2e9e7", strokeDasharray: "4 4" }, tick)),
        series.map((segment) => {
          const line = segment.map((point) => `${point.x},${y(point.rate)}`).join(" ");
          return /* @__PURE__ */ jsxs("g", { children: [
            /* @__PURE__ */ jsx("polygon", { points: `${segment[0].x},${baseline} ${line} ${segment.at(-1).x},${baseline}`, fill: `url(#${fill})` }),
            /* @__PURE__ */ jsx("polyline", { points: line, vectorEffect: "non-scaling-stroke", fill: "none", stroke: "#306a64", strokeWidth: "2.5" })
          ] }, segment[0].i);
        })
      ] }),
      coordinates.filter((point) => point.rate !== null).map((point) => /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          className: "chart-point",
          "aria-label": `${point.label}, ${percent(point.rate)} attendance`,
          style: { left: point.left, top: yPercent(point.rate) },
          onFocus: () => setHighlight(point.i),
          onBlur: () => setHighlight(-1),
          onMouseEnter: () => setHighlight(point.i),
          onMouseLeave: () => setHighlight(-1)
        },
        point.i
      )),
      activePoint && activePoint.rate !== null && /* @__PURE__ */ jsxs(
        "span",
        {
          className: "chart-tip",
          "data-below": activePoint.rate >= 75,
          "aria-hidden": "true",
          style: { "--point-x": activePoint.left, top: yPercent(activePoint.rate) },
          children: [
            activePoint.label,
            " \xB7 ",
            percent(activePoint.rate)
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsx("div", { className: "chart-dates", style: { "--week-count": points.length }, children: points.map((point) => /* @__PURE__ */ jsx("span", { children: point.label }, point.label)) })
  ] });
}
export {
  AttendanceChart as default
};
