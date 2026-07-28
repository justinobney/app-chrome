import GoogleDrive, { type DriveItem } from "./chrome";
import type { Demo } from "../_shared/gallery";

/** The "no structure, impossible to navigate" fixture. */
export const messyFiles: DriveItem[] = [
  { name: "Meeting Notes Feb 12.docx", kind: "doc" },
  { name: "contact info.txt", kind: "text" },
  { name: "Random Ideas", kind: "folder" },
  { name: "partner proposal v2.docx", kind: "doc" },
  { name: "TODO list.txt", kind: "text" },
  { name: "Notes from call.docx", kind: "doc" },
  { name: "2024 Projects", kind: "folder" },
  { name: "daily notes feb 14.txt", kind: "text" },
];

/** Same content, given a shape an AI can navigate. */
export const structuredFiles: DriveItem[] = [
  { name: "My Vault", kind: "folder", depth: 0 },
  { name: "Log", kind: "folder", depth: 1 },
  { name: "Daily", kind: "folder", depth: 2 },
  { name: "2026-02-12.md", kind: "text", depth: 3 },
  { name: "2026-02-13.md", kind: "text", depth: 3 },
  { name: "2026-02-14.md", kind: "text", depth: 3 },
  { name: "2026-02-15.md", kind: "text", depth: 3, highlight: true },
  { name: "Meetings", kind: "folder", depth: 2 },
  { name: "2026-02-12-Team-Sync.md", kind: "text", depth: 3 },
];

export const demo: Demo = {
  stageWidth: 640,
  knobs: [
    { name: "fixture", label: "Fixture", type: "select", options: ["messy", "structured"], default: "messy" },
    { name: "view", label: "View", type: "select", options: ["list", "grid"], default: "list" },
    { name: "showViewToggle", label: "View toggle", type: "boolean", default: true },
  ],
  // `defaultView` + a changing key, not a controlled `view` — otherwise the
  // knob would win and the in-component toggle would look broken.
  render: (v) => (
    <GoogleDrive
      key={String(v.view)}
      items={v.fixture === "structured" ? structuredFiles : messyFiles}
      defaultView={v.view as "list" | "grid"}
      showViewToggle={v.showViewToggle as boolean}
    />
  ),
};
