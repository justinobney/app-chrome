import CodexApp, { type CodexProject } from "./chrome";
import type { Demo } from "../_shared/gallery";

/**
 * Aspirational fixtures — see the note in `claude-desktop/demo.tsx`. Chat names
 * are real engineering problems a viewer recognises, not scratch sessions.
 */
export const sampleProjects: CodexProject[] = [
  {
    name: "platform",
    chats: [
      "Trace the checkout timeout",
      "Add idempotency keys to payments",
      "Why is the build 4 minutes slower",
      "Migrate auth to short-lived tokens",
    ],
    showMore: true,
  },
  { name: "data-pipeline", chats: ["Backfill the events table safely"] },
  { name: "~/code/platform", emptyNote: "No chats", active: true },
  {
    name: "mobile",
    chats: [
      "Reduce cold start time",
      "Offline queue for drafts",
      "Crash triage — last release",
    ],
    showMore: true,
  },
  { name: "infra", chats: ["Blue-green deploy runbook"] },
];

export const demo: Demo = {
  stageWidth: 1040,
  knobs: [
    { name: "showAccess", label: "Access warning", type: "boolean", default: true },
    { name: "showWorkingDir", label: "Working dir chip", type: "boolean", default: true },
    { name: "height", label: "Height", type: "number", min: 480, max: 820, step: 20, default: 640 },
  ],
  render: (v) => (
    <CodexApp
      height={v.height as number}
      pinned={["Explore the codebase"]}
      projects={sampleProjects}
      workingDir={v.showWorkingDir ? "~/code/platform" : undefined}
      accessLabel={v.showAccess ? "Full access" : ""}
      user={{ name: "Alex Morgan", initials: "AM" }}
    />
  ),
};
