import CodeEditor, { type EditorLine } from "./chrome";
import type { Demo } from "../_shared/gallery";

export const sampleLines: EditorLine[] = [
  { content: "# Intent: notification bell" },
  { content: "" },
  { content: "**Goal**: surface unread counts without a full page load." },
  { content: "" },
  { content: "## Behaviour" },
  { content: "- Poll every 30s while the tab is focused", indent: 0 },
  { content: "- Pause polling when hidden", indent: 0 },
  { content: "- Optimistically clear on click", indent: 0, added: true },
  { content: "- Clear only after the server confirms", indent: 0, removed: true },
  { content: "" },
  { content: "## Out of scope" },
  { content: "- Push notifications", indent: 0 },
  { content: "- Per-category muting", indent: 0, highlight: true },
];

export const demo: Demo = {
  stageWidth: 760,
  knobs: [
    { name: "showLineNumbers", label: "Line numbers", type: "boolean", default: true },
    { name: "showMinimap", label: "Minimap", type: "boolean", default: false },
    { name: "showTabClose", label: "Tab close buttons", type: "boolean", default: false },
    { name: "language", label: "Token colouring", type: "select", options: ["markdown", "none"], default: "markdown" },
  ],
  render: (v) => (
    <CodeEditor
      title="VS Code"
      tabs={[
        { name: "intent.md", active: true, icon: "markdown", modified: true },
        { name: "NotificationBell.tsx", icon: "typescript" },
      ]}
      lines={sampleLines}
      showLineNumbers={v.showLineNumbers as boolean}
      showMinimap={v.showMinimap as boolean}
      showTabClose={v.showTabClose as boolean}
      language={v.language as "markdown" | "none"}
    />
  ),
};
