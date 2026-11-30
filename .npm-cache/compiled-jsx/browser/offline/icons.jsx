import { jsx } from "react/jsx-runtime";
function icon(path) {
  return function Icon({ size = 24, strokeWidth = 1.8, ...props }) {
    return /* @__PURE__ */ jsx(
      "svg",
      {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        ...props,
        children: /* @__PURE__ */ jsx("path", { d: path })
      }
    );
  };
}
const Activity = icon("M3 12h4l3-8 4 16 3-8h4");
const ArrowDownToLine = icon("M12 3v12m-4-4 4 4 4-4M5 20h14");
const ArrowLeft = icon("M19 12H5m7 7-7-7 7-7");
const ArrowRight = icon("M5 12h14m-7-7 7 7-7 7");
const ArrowUpRight = icon("M7 17 17 7M7 7h10v10");
const BookOpen = icon("M12 6v15M3 5h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5v14h-5a4 4 0 0 0-4 2 4 4 0 0 0-4-2H3z");
const Building2 = icon("M4 21h16M6 21V3h10v18m0-12h3v12M9 7h1m2 0h1M9 11h1m2 0h1m-4 4h1m2 0h1");
const CalendarDays = icon("M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm3 11h.01m4 0h.01m4 0h.01");
const Camera = icon("M4 6h4l2-3h4l2 3h4a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zm12 7a4 4 0 1 0-8 0 4 4 0 0 0 8 0z");
const ChartNoAxesCombined = icon("M3 3v18h18M6 15l4-5 4 3 6-7m-4 0h4v4");
const Check = icon("m5 12 4 4L19 6");
const ChevronDown = icon("m6 9 6 6 6-6");
const ChevronRight = icon("m9 18 6-6-6-6");
const CircleAlert = icon("M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zm0-14v4m0 4h.01");
const ClipboardList = icon("M8 5H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3m-6-2h4a2 2 0 0 1 2 2v2H8V5a2 2 0 0 1 2-2zm0 9h6m-6 4h6m-9-4h.01m0 4h.01");
const Clock3 = icon("M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zm0-14v4h4");
const Copy = icon("M8 8h12v13H8zM16 5V3H3v13h2");
const DoorOpen = icon("M3 21h18m-14 0V3l10 2v16m-4-8h.01");
const Eye = icon("M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7zm13 0a3 3 0 1 0-6 0 3 3 0 0 0 6 0z");
const EyeOff = icon("m3 3 18 18M2 12s4-7 10-7c6 0 10 7 10 7a17 17 0 0 1-3 4m-4 2c-1 .6-2 1-3 1-6 0-10-7-10-7");
const GraduationCap = icon("m2 10 10-5 10 5-10 5-10-5zm4 2v5c4 3 8 3 12 0v-5m4-2v6");
const House = icon("m3 11 9-8 9 8v10h-6v-6H9v6H3z");
const LayoutDashboard = icon("M3 3h8v11H3zm10 0h8v6h-8zm0 8h8v10h-8zM3 16h8v5H3z");
const ListChecks = icon("m3 6 2 2 3-4m2 2h11M3 12l2 2 3-4m2 2h11m-18 6 2 2 3-4m2 2h11");
const LogOut = icon("M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5m4-13 5 5-5 5m5-5H8");
const Mail = icon("M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm-2 3 10 6 10-6");
const Menu = icon("M4 6h16M4 12h16M4 18h16");
const Plus = icon("M12 5v14m-7-7h14");
const QrCode = icon("M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM15 15h3v3h3v3m-6 0h.01M12 6h.01M6 12h.01M12 12h.01M21 12h.01");
const RefreshCw = icon("M20 6v5h-5m5 0a8 8 0 0 0-14-5m-2 12v-5h5m-5 0a8 8 0 0 0 14 5");
const ScanLine = icon("M4 8V6a2 2 0 0 1 2-2h2m8 0h2a2 2 0 0 1 2 2v2m0 8v2a2 2 0 0 1-2 2h-2m-8 0H6a2 2 0 0 1-2-2v-2M4 12h16");
const Search = icon("M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0zm-2 5 6 6");
const Settings2 = icon("M3 7h7m4 0h7M3 17h12m4 0h2m-7-10a2 2 0 1 0-4 0 2 2 0 0 0 4 0zm5 10a2 2 0 1 0-4 0 2 2 0 0 0 4 0z");
const ShieldCheck = icon("M12 22C5 19 3 15 3 6l9-4 9 4c0 9-2 13-9 16zm-4-10 3 3 5-6");
const Square = icon("M5 5h14v14H5z");
const UserRound = icon("M16 8a4 4 0 1 0-8 0 4 4 0 0 0 8 0zM4 21v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2");
const UsersRound = icon("M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zm3-4a4 4 0 0 1 0 8");
const X = icon("m6 6 12 12M18 6 6 18");
export {
  Activity,
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  CalendarDays,
  Camera,
  ChartNoAxesCombined,
  Check,
  ChevronDown,
  ChevronRight,
  CircleAlert,
  ClipboardList,
  Clock3,
  Copy,
  DoorOpen,
  Eye,
  EyeOff,
  GraduationCap,
  House,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Mail,
  Menu,
  Plus,
  QrCode,
  RefreshCw,
  ScanLine,
  Search,
  Settings2,
  ShieldCheck,
  Square,
  UserRound,
  UsersRound,
  X
};
