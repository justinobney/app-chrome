import GoogleSheets from "./chrome";
import type { Demo } from "../_shared/gallery";

/** Sparse by design — a spreadsheet fixture should read like a spreadsheet. */
export const sampleCells: Record<string, string> = {
  A1: "Meeting", B1: "Date", C1: "Attendees", D1: "Follow-up",
  A2: "Partner Discussion", B2: "2026-02-15", C2: "3", D2: "Proposal",
  A3: "Team Standup", B3: "2026-02-15", C3: "6", D3: "—",
  A4: "Vendor Intro", B4: "2026-02-14", C4: "4", D4: "Pricing",
  A5: "Roadmap Review", B5: "2026-02-13", C5: "5", D5: "Timeline",
};

export const demo: Demo = {
  stageWidth: 860,
  knobs: [
    { name: "headerRow", label: "Header row", type: "boolean", default: true },
    { name: "showToolbar", label: "Toolbar", type: "boolean", default: true },
    { name: "showFormulaBar", label: "Formula bar", type: "boolean", default: true },
    { name: "rows", label: "Rows", type: "number", min: 4, max: 14, step: 1, default: 8 },
  ],
  render: (v) => (
    <GoogleSheets
      title="Meeting Log 2026"
      data={sampleCells}
      rows={v.rows as number}
      headerRow={v.headerRow as boolean}
      showToolbar={v.showToolbar as boolean}
      showFormulaBar={v.showFormulaBar as boolean}
      defaultSelected="A2"
    />
  ),
};
