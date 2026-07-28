import PRDiff, { type DiffFile, type PRStatus } from "./chrome";
import type { Demo } from "../_shared/gallery";

export const sampleFiles: DiffFile[] = [
  {
    path: "src/components/NotificationBell.tsx",
    additions: 42,
    deletions: 8,
    lines: [
      { type: "info", content: "@@ -12,7 +12,9 @@", oldNumber: 12, newNumber: 12 },
      { type: "context", content: "export function NotificationBell() {", oldNumber: 12, newNumber: 12 },
      { type: "removed", content: "  const [count, setCount] = useState(0);", oldNumber: 13 },
      { type: "added", content: "  const { count, markRead } = useNotifications();", newNumber: 13 },
      { type: "added", content: "  const hidden = useDocumentHidden();", newNumber: 14 },
      { type: "context", content: "  return (", oldNumber: 14, newNumber: 15 },
    ],
  },
  { path: "src/hooks/useNotifications.ts", additions: 61, deletions: 0 },
  { path: "src/hooks/useNotifications.test.ts", additions: 88, deletions: 0 },
];

export const demo: Demo = {
  stageWidth: 780,
  knobs: [
    { name: "status", label: "Status", type: "select", options: ["open", "merged", "draft"], default: "merged" },
    { name: "showFullDiff", label: "Inline diff", type: "boolean", default: true },
    { name: "showChecks", label: "Checks footer", type: "boolean", default: true },
  ],
  render: (v) => (
    <PRDiff
      title="Add notification bell with optimistic clear"
      branch="feat/notification-bell"
      files={sampleFiles}
      status={v.status as PRStatus}
      showFullDiff={v.showFullDiff as boolean}
      checks={v.showChecks ? "All checks have passed • 24 tests, 0 failures" : null}
    />
  ),
};
