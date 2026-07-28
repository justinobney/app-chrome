import GoogleDocs, { type DocBlock, type Collaborator } from "./chrome";
import type { Demo } from "../_shared/gallery";

const collaborators: Collaborator[] = [
  { initials: "AR", color: "emerald" },
  { initials: "JO", color: "amber" },
  { initials: "M", color: "rose" },
  { initials: "K", color: "purple" },
];

export const sampleDoc: DocBlock[] = [
  { type: "title", text: "Partnership Proposal — Q1 Deliverables" },
  { type: "p", text: "Prepared for the operations team ahead of the 15 Feb review." },
  { type: "spacer" },
  { type: "h1", text: "Summary" },
  {
    type: "p",
    text: "Weekly reporting currently takes six hours of manual consolidation. This proposal reduces that to under thirty minutes by integrating directly with the existing scheduling system.",
  },
  { type: "spacer" },
  { type: "h2", text: "Scope" },
  { type: "bullet", text: "Read-only integration with the current calendar" },
  { type: "bullet", text: "Automated weekly rollup, delivered Monday 08:00" },
  { type: "bullet", text: "Exception reporting for missed check-ins", suggested: true },
  { type: "spacer" },
  { type: "h2", text: "Open questions" },
  { type: "numbered", text: "What is the timeline pressure on their side?" },
  { type: "numbered", text: "Who else needs to sign off?" },
];

export const demo: Demo = {
  stageWidth: 880,
  knobs: [
    { name: "showRuler", label: "Ruler", type: "boolean", default: true },
    { name: "showToolbar", label: "Toolbar", type: "boolean", default: true },
    { name: "presence", label: "Collaborators", type: "number", min: 0, max: 4, step: 1, default: 3 },
    { name: "pageHeight", label: "Page height", type: "number", min: 260, max: 620, step: 20, default: 420 },
  ],
  render: (v) => (
    <GoogleDocs
      title="Partnership Proposal"
      blocks={sampleDoc}
      showRuler={v.showRuler as boolean}
      showToolbar={v.showToolbar as boolean}
      pageHeight={v.pageHeight as number}
      presence={collaborators.slice(0, v.presence as number)}
    />
  ),
};
