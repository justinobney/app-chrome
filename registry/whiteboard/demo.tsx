import Whiteboard, { type Sticky, type Connector, type Cursor } from "./chrome";
import type { Demo } from "../_shared/gallery";

/**
 * A pilot-planning board where the AI drew the right-hand cluster — a founder
 * and a teammate mapping the Northwind pilot, with the model's proposed
 * workstreams tinted and dashed so the room sees which part it generated.
 */
export const sampleStickies: Sticky[] = [
  { text: "Northwind pilot — plan", x: 22, y: 16, color: "yellow", lead: true },
  { text: "Sarah: reporting is the pain (6 hrs/Fri)", x: 15, y: 40, color: "yellow" },
  { text: "Marcus: needs integration specs to sign", x: 15, y: 66, color: "pink" },
  { text: "4-week pilot, starts the 1st", x: 34, y: 54, color: "blue" },

  // AI-generated cluster
  { text: "Proposed workstreams", x: 72, y: 16, color: "violet", lead: true, ai: true },
  { text: "1 · Integration one-pager → Marcus", x: 72, y: 40, color: "violet", ai: true },
  { text: "2 · Reporting automation pilot", x: 72, y: 62, color: "violet", ai: true },
  { text: "3 · Success criteria in writing", x: 72, y: 82, color: "violet", ai: true },
];

export const sampleConnectors: Connector[] = [
  { from: [22, 20], to: [15, 36] },
  { from: [22, 20], to: [15, 62] },
  { from: [22, 20], to: [34, 50] },
  { from: [72, 20], to: [72, 36] },
  { from: [72, 20], to: [72, 58] },
  { from: [72, 20], to: [72, 78] },
];

export const sampleCursors: Cursor[] = [
  { name: "Priya", x: 40, y: 30, color: "green" },
];

export const sampleCollaborators = [
  { name: "Alex", color: "blue" as const },
  { name: "Priya", color: "green" as const },
];

export const demo: Demo = {
  stageWidth: 900,
  knobs: [
    { name: "showConnectors", label: "Connectors", type: "boolean", default: true },
    { name: "showCursor", label: "Collaborator cursor", type: "boolean", default: true },
    { name: "height", label: "Height", type: "number", min: 400, max: 720, step: 20, default: 560 },
  ],
  render: (v) => (
    <Whiteboard
      height={v.height as number}
      title="Northwind pilot — planning"
      stickies={sampleStickies}
      connectors={v.showConnectors ? sampleConnectors : []}
      cursors={v.showCursor ? sampleCursors : []}
      collaborators={sampleCollaborators}
    />
  ),
};
