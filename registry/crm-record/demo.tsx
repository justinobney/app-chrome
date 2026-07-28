import CrmRecord, { type CrmField, type TimelineEntry } from "./chrome";
import type { Demo } from "../_shared/gallery";

/**
 * Same cast as `agent-approval`, `notion-workspace` and `obsidian-workspace` —
 * the four read as one system in a deck. Here the meeting learnings have landed
 * on the business record, and the `Automated` entries are the ones the
 * day-start agent wrote while the founder was elsewhere.
 */
export const sampleFields: CrmField[] = [
  { label: "Primary contact", person: { name: "Sarah Chen", color: "emerald" } },
  { label: "Email", text: "sarah@northwind-logistics.com", mono: true },
  { label: "Segment", tags: [{ label: "Mid-market", color: "blue" }, { label: "Logistics", color: "violet" }] },
  { label: "Owner", person: { name: "Alex Morgan", color: "violet" } },
  { label: "Deal size", text: "$48,000 / yr", mono: true },
  { label: "Source", text: "Inbound — conference" },
  { label: "Next step", text: "Send integration one-pager" },
];

export const sampleTimeline: TimelineEntry[] = [
  {
    kind: "note",
    title: "Pilot scope captured from meeting",
    detail: "“Weekly reporting currently takes 6 hours every Friday” added to Sarah's profile from the 14 Jul recap.",
    actor: "Day-start automation",
    time: "2h ago",
    bySystem: true,
  },
  {
    kind: "stage",
    title: "Stage moved to Pilot",
    detail: "Triggered when the recap detected “agreed to a 4-week pilot”.",
    actor: "Day-start automation",
    time: "2h ago",
    bySystem: true,
  },
  {
    kind: "meeting",
    title: "Pricing review — Enterprise tier",
    detail: "17 min. Two stakeholders, pilot agreed. Marcus wants integration specifics first.",
    actor: "Alex Morgan",
    time: "Yesterday",
  },
  {
    kind: "email",
    title: "Follow-up sent",
    detail: "Recap and pilot timeline shared with Sarah and Marcus.",
    actor: "Alex Morgan",
    time: "Jul 8",
  },
  {
    kind: "call",
    title: "Intro call",
    actor: "Alex Morgan",
    time: "Jun 27",
  },
];

export const demo: Demo = {
  stageWidth: 1080,
  knobs: [
    {
      name: "accent", label: "Accent", type: "select",
      options: ["blue", "emerald", "purple", "orange", "amber"], default: "blue",
    },
    {
      name: "currentStage", label: "Pipeline stage", type: "number",
      min: 0, max: 4, step: 1, default: 2,
    },
    { name: "height", label: "Height", type: "number", min: 460, max: 860, step: 20, default: 620 },
  ],
  render: (v) => (
    <CrmRecord
      height={v.height as number}
      accent={v.accent as "blue"}
      name="Northwind Logistics"
      company="Sarah Chen · VP Operations"
      avatarColor="amber"
      recordType="Deal"
      headline="$48,000 · Pilot"
      stages={["Lead", "Qualified", "Pilot", "Proposal", "Closed"]}
      currentStage={v.currentStage as number}
      fields={sampleFields}
      timeline={sampleTimeline}
    />
  ),
};
