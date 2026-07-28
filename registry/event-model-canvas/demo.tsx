import EventModelCanvas, {
  type CanvasNode,
  type EMBand,
  type SpecCard,
} from "./chrome";
import type { Demo } from "../_shared/gallery";

/**
 * The reference booking example (Dymitruk's teaching domain, not a client): a
 * guest registers, books a room, a proximity automation notices they've left,
 * checkout and payment processors fire, and a sales report reads the ledger.
 * It exercises every feature — actor lanes, wireframe screens, gear
 * automations, external GPS input, and the four spec slices.
 */

const BANDS: EMBand[] = [
  { key: "manager", y: 82, label: "Manager" },
  { key: "guest", y: 192, label: "Guest" },
  { key: "proc", y: 252 },
  { key: "cmd", y: 366 },
  { key: "inventory", y: 458, label: "Inventory", divider: true },
  { key: "auth", y: 532, label: "Auth", divider: true },
  { key: "payment", y: 602, label: "Payment", divider: true },
  { key: "location", y: 676, label: "Location", divider: true },
  { key: "gps", y: 752, label: "GPS", divider: true },
];

const NODES: CanvasNode[] = [
  // screens
  { id: "sc-register", kind: "screen", label: "Register", x: 90, band: "guest" },
  { id: "sc-addroom", kind: "screen", label: "Add Room", x: 250, band: "manager" },
  { id: "sc-bookroom", kind: "screen", label: "Book Room", x: 540, band: "guest" },
  { id: "sc-cleaning", kind: "screen", label: "Cleaning Schedule", x: 700, band: "manager" },
  { id: "sc-checkin", kind: "screen", label: "Check In", x: 860, band: "guest" },
  { id: "sc-checkout", kind: "screen", label: "Check Out", x: 1330, band: "guest" },
  { id: "sc-sales", kind: "screen", label: "Sales Report", x: 1900, band: "manager", chart: true },

  // automations
  { id: "proc-checkout", kind: "automation", label: "Checkout Processor", x: 1190, band: "proc" },
  { id: "proc-payment", kind: "automation", label: "Payment Processor", x: 1690, band: "proc" },

  // commands + views on the timeline
  { id: "cmd-register", kind: "command", label: "Register", x: 90, band: "cmd" },
  { id: "cmd-addroom", kind: "command", label: "Add Room", x: 250, band: "cmd" },
  { id: "vw-availability", kind: "view", label: "Room Availability", x: 400, band: "cmd" },
  { id: "cmd-bookroom", kind: "command", label: "Book Room", x: 540, band: "cmd", spec: "state-change" },
  { id: "cmd-readyroom", kind: "command", label: "Ready Room", x: 700, band: "cmd" },
  { id: "cmd-checkin", kind: "command", label: "Check In", x: 860, band: "cmd" },
  { id: "cmd-translator", kind: "command", label: "Hotel Proximity Translator", x: 1030, band: "cmd", spec: "external-input" },
  { id: "vw-roster", kind: "view", label: "Guest Roster", x: 1190, band: "cmd" },
  { id: "cmd-checkout", kind: "command", label: "Check Out", x: 1330, band: "cmd" },
  { id: "cmd-pay", kind: "command", label: "Pay", x: 1470, band: "cmd" },
  { id: "vw-topay", kind: "view", label: "Payments to Process", x: 1610, band: "cmd" },
  { id: "cmd-process", kind: "command", label: "Process Payment", x: 1750, band: "cmd", spec: "external-output" },
  { id: "vw-sales", kind: "view", label: "Sales Report", x: 1900, band: "cmd", spec: "state-view" },

  // events in context lanes
  { id: "ev-registered", kind: "event", label: "Registered", x: 90, band: "auth" },
  { id: "ev-roomadded", kind: "event", label: "Room Added", x: 250, band: "inventory" },
  { id: "ev-roombooked", kind: "event", label: "Room Booked", x: 540, band: "inventory" },
  { id: "ev-roomreadied", kind: "event", label: "Room Readied", x: 700, band: "inventory" },
  { id: "ev-checkedin", kind: "event", label: "Checked In", x: 860, band: "inventory" },
  { id: "ev-entered", kind: "event", label: "Entered Hotel", x: 975, band: "location" },
  { id: "ev-exited", kind: "event", label: "Exited Hotel", x: 1085, band: "location" },
  { id: "ev-lefthotel", kind: "event", label: "Guest Left Hotel", x: 1190, band: "inventory" },
  { id: "ev-checkedout", kind: "event", label: "Checked Out", x: 1330, band: "inventory" },
  { id: "ev-payrequested", kind: "event", label: "Payment Requested", x: 1470, band: "payment" },
  { id: "ev-paysucceeded", kind: "event", label: "Payment Succeeded", x: 1750, band: "payment" },

  // external state input
  { id: "gps-1", kind: "external", x: 910, band: "gps", coord: ["50.04836", "8.56790"] },
  { id: "gps-2", kind: "external", x: 1000, band: "gps", coord: ["50.04836", "8.56790"] },
  { id: "gps-3", kind: "external", x: 1090, band: "gps", coord: ["50.14836", "8.66790"] },
  { id: "gps-4", kind: "external", x: 1180, band: "gps", coord: ["50.14836", "8.76790"] },
];

const EDGES: [string, string][] = [
  ["sc-register", "cmd-register"], ["cmd-register", "ev-registered"],
  ["sc-addroom", "cmd-addroom"], ["cmd-addroom", "ev-roomadded"], ["ev-roomadded", "vw-availability"],
  ["vw-availability", "sc-bookroom"], ["sc-bookroom", "cmd-bookroom"], ["cmd-bookroom", "ev-roombooked"],
  ["sc-cleaning", "cmd-readyroom"], ["cmd-readyroom", "ev-roomreadied"],
  ["sc-checkin", "cmd-checkin"], ["cmd-checkin", "ev-checkedin"], ["ev-checkedin", "vw-roster"],
  ["gps-1", "cmd-translator"], ["gps-2", "cmd-translator"], ["gps-3", "cmd-translator"], ["gps-4", "cmd-translator"],
  ["cmd-translator", "ev-entered"], ["cmd-translator", "ev-exited"], ["cmd-translator", "ev-lefthotel"],
  ["ev-lefthotel", "proc-checkout"], ["ev-lefthotel", "vw-roster"],
  ["proc-checkout", "cmd-checkout"], ["sc-checkout", "cmd-checkout"], ["cmd-checkout", "ev-checkedout"],
  ["cmd-pay", "ev-payrequested"], ["ev-payrequested", "proc-payment"], ["proc-payment", "cmd-process"],
  ["cmd-process", "ev-paysucceeded"], ["ev-paysucceeded", "vw-topay"],
  ["ev-checkedout", "vw-sales"], ["ev-paysucceeded", "vw-sales"], ["sc-sales", "vw-sales"],
];

const SPECS: SpecCard[] = [
  {
    kind: "state-change", title: "State Change",
    rows: [
      { label: "Given", chips: [{ kind: "event", label: "Registered" }] },
      { label: "When", chips: [{ kind: "command", label: "Book Room" }] },
      { label: "Then", chips: [{ kind: "event", label: "Room Booked" }] },
    ],
  },
  {
    kind: "state-view", title: "State View",
    rows: [
      { label: "Given", chips: [{ kind: "event", label: "Payment Succeeded" }] },
      { label: "Then", chips: [{ kind: "view", label: "Sales Report" }] },
    ],
  },
  {
    kind: "external-input", title: "External State Input",
    rows: [
      { label: "Given", chips: [{ kind: "external", label: "GPS Update" }] },
      { label: "When", chips: [{ kind: "command", label: "Translate To Location" }] },
      { label: "Then", chips: [{ kind: "event", label: "Entered / Exited Hotel" }] },
    ],
  },
  {
    kind: "external-output", title: "External State Output",
    rows: [
      { label: "Given", chips: [{ kind: "event", label: "Payment Requested" }] },
      { label: "When", chips: [{ kind: "command", label: "Process Payment" }] },
      { label: "Then", chips: [{ kind: "event", label: "Payment Succeeded" }] },
    ],
  },
];

const FOCUS: Record<string, string | null> = {
  none: null,
  "External input (GPS)": "cmd-translator",
  "State change": "cmd-bookroom",
  "External output": "cmd-process",
  "State view": "vw-sales",
};

export const demo: Demo = {
  stageWidth: 1180,
  knobs: [
    { name: "interactive", label: "Slice highlight", type: "boolean", default: true },
    {
      name: "focus", label: "Pin a slice", type: "select",
      options: ["none", "External input (GPS)", "State change", "External output", "State view"],
      default: "none",
    },
    { name: "showLegend", label: "Legend", type: "boolean", default: true },
  ],
  render: (v) => (
    <EventModelCanvas
      nodes={NODES}
      bands={BANDS}
      edges={EDGES}
      specs={SPECS}
      width={2060}
      height={830}
      axisY={308}
      interactive={v.interactive as boolean}
      selectedId={FOCUS[v.focus as string] ?? null}
      showLegend={v.showLegend as boolean}
    />
  ),
};
