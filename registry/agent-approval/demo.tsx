import AgentApproval, { type Proposal } from "./chrome";
import type { Demo } from "../_shared/gallery";

/**
 * The scenario is an agent reading a meeting recap and proposing facts to write
 * into a knowledge vault — the moment worth showing is that it *stops* before
 * touching the files.
 */
export const sampleProposals: Proposal[] = [
  {
    subject: "Sarah Chen",
    kind: "person",
    claim: "Weekly reporting currently takes 6 hours every Friday",
    state: "awaiting",
    question: "Add to Sarah's profile?",
  },
  {
    subject: "Marcus Rivera",
    kind: "person",
    claim: "Wants specifics on integration approach before committing",
    question: "Add to Marcus's profile?",
  },
  {
    subject: "Northwind Logistics",
    kind: "org",
    claim: "Status: Active Discussion — agreed to 4-week pilot engagement",
    question: "Update the organisation record?",
  },
];

export const sampleLines = [
  "Reading meeting recap...",
  "Extracting learnings...",
];

export const demo: Demo = {
  stageWidth: 720,
  knobs: [
    { name: "interactive", label: "Runs its own cursor", type: "boolean", default: true },
    { name: "showLines", label: "Narration lines", type: "boolean", default: true },
    { name: "showDeny", label: "Skip action", type: "boolean", default: true },
    {
      name: "accent", label: "Accent", type: "select",
      options: ["orange", "amber", "emerald", "blue", "purple"], default: "orange",
    },
    { name: "reset", label: "Reset gate", type: "action", default: 0 },
  ],
  render: (v) => (
    <AgentApproval
      // The gate keeps its own answers; changing the key starts it over.
      key={`${v.reset}-${v.interactive}-${v.accent}`}
      title="Claude Code"
      lines={v.showLines ? sampleLines : []}
      heading="Found 3 learnings to confirm:"
      proposals={sampleProposals}
      interactive={v.interactive as boolean}
      denyLabel={v.showDeny ? "Skip" : null}
      accent={v.accent as "orange"}
    />
  ),
};
