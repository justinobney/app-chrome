import { CloudSun } from "lucide-react";
import EinkDisplay, { type EinkSection } from "./chrome";
import type { Demo } from "../_shared/gallery";

/**
 * The morning brief, on the desk — the same day the rest of the deck runs
 * through, rendered as ambient output rather than a screen you open. The one
 * emphasised line per section is where the eye should land.
 */
export const sampleSections: EinkSection[] = [
  {
    label: "Schedule",
    items: [
      { lead: "9:00", text: "Focus block — pilot one-pager" },
      { lead: "11:00", text: "Pricing review · Northwind", emphasis: true },
      { lead: "1:30", text: "1:1 — Priya" },
      { lead: "4:00", text: "Investor update draft" },
    ],
  },
  {
    label: "On you today",
    items: [
      { lead: "○", text: "Send integration one-pager to Marcus", emphasis: true },
      { lead: "○", text: "Confirm pilot success criteria" },
      { lead: "✓", text: "Share pilot timeline", done: true },
    ],
  },
  {
    label: "About to slip",
    items: [
      { text: "Northwind pilot scope — unconfirmed 3 days" },
      { text: "Harborline follow-up — no reply since Mon" },
    ],
  },
  {
    label: "Overnight",
    items: [
      { text: "2 transcripts processed" },
      { text: "Churn analysis ready (Priya)", emphasis: true },
    ],
  },
];

export const demo: Demo = {
  stageWidth: 640,
  knobs: [
    { name: "bezel", label: "Device bezel", type: "boolean", default: true },
    { name: "ghosting", label: "Refresh ghosting", type: "boolean", default: true },
    { name: "showBrief", label: "One-line brief", type: "boolean", default: true },
    { name: "width", label: "Screen width", type: "number", min: 360, max: 560, step: 20, default: 460 },
  ],
  render: (v) => (
    <EinkDisplay
      width={v.width as number}
      bezel={v.bezel as boolean}
      ghosting={v.ghosting as boolean}
      heading="Friday"
      subheading="July 24"
      BadgeIcon={CloudSun}
      badge="72°"
      brief={
        v.showBrief
          ? "Three meetings. Two need prep. The only thing that can slip today is the Northwind one-pager."
          : undefined
      }
      sections={sampleSections}
      updated="Updated 6:00 AM"
    />
  ),
};
