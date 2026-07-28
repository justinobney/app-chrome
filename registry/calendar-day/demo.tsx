import CalendarDay, { type CalendarEvent } from "./chrome";
import { ACCENT_NAMES, type ChromeAccent } from "../_shared/accent";
import type { Demo } from "../_shared/gallery";

export const sampleEvents: CalendarEvent[] = [
  {
    id: "standup",
    start: "09:00",
    end: "09:30",
    title: "Team Standup",
    attendees: ["Team"],
    color: "blue",
  },
  {
    id: "partner",
    start: "14:00",
    end: "15:00",
    title: "Partner Discussion",
    attendees: ["A. Rivera", "J. Okafor"],
    description: "Follow-up on Q1 deliverables",
    color: "purple",
  },
  {
    id: "eod",
    start: "17:00",
    end: "17:30",
    title: "End of Day Review",
    color: "emerald",
  },
];

export const demo: Demo = {
  stageWidth: 640,
  knobs: [
    { name: "connected", label: "Connected", type: "boolean", default: true },
    { name: "showDetailCard", label: "Hover detail card", type: "boolean", default: true },
    { name: "hourHeight", label: "Hour height (px)", type: "number", min: 24, max: 72, step: 4, default: 36 },
    { name: "accent", label: "Accent", type: "select", options: ACCENT_NAMES, default: "orange" },
  ],
  render: (v) => (
    <CalendarDay
      date="Feb 15, 2026"
      events={sampleEvents}
      connected={v.connected as boolean}
      showDetailCard={v.showDetailCard as boolean}
      hourHeight={v.hourHeight as number}
      accent={v.accent as ChromeAccent}
    />
  ),
};
