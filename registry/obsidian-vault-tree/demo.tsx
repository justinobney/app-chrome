import ObsidianVaultTree, { type VaultItem } from "./chrome";
import { ACCENT_NAMES, type ChromeAccent } from "../_shared/accent";
import type { Demo } from "../_shared/gallery";

/**
 * Staged vault: stage 0 is just the log, stage 1 adds entities, stage 2 adds
 * the agent config. Advance `stage` to tell the "it grows as it learns" story.
 */
export const sampleVault: VaultItem[] = [
  { name: "Log/", type: "folder", depth: 0 },
  { name: "Daily/", type: "folder", depth: 1 },
  { name: "2026-02-15.md", type: "file", depth: 2, highlight: true },
  { name: "Meetings/", type: "folder", depth: 1, fromStage: 1 },

  { name: "Entities/", type: "folder", depth: 0, fromStage: 1 },
  { name: "People/", type: "folder", depth: 1, fromStage: 1 },
  { name: "A-Rivera.md", type: "file", depth: 2, fromStage: 1, highlight: true },
  { name: "J-Okafor.md", type: "file", depth: 2, fromStage: 1, highlight: true },
  { name: "Organizations/", type: "folder", depth: 1, fromStage: 1 },
  { name: "Directory.md", type: "file", depth: 1, fromStage: 1 },

  { name: ".claude/", type: "folder", depth: 0, fromStage: 2 },
  { name: "commands/", type: "folder", depth: 1, fromStage: 2 },
  { name: "daily-note.md", type: "file", depth: 2, fromStage: 2, highlight: true, badge: "NEW" },
  { name: "process-meeting.md", type: "file", depth: 2, fromStage: 2, highlight: true, badge: "NEW" },
  { name: "CLAUDE.md", type: "file", depth: 0, fromStage: 2 },
];

export const demo: Demo = {
  stageWidth: 480,
  knobs: [
    { name: "stage", label: "Stage", type: "number", min: 0, max: 2, step: 1, default: 1 },
    { name: "showLegend", label: "Legend", type: "boolean", default: true },
    { name: "accent", label: "Accent", type: "select", options: ACCENT_NAMES, default: "orange" },
  ],
  render: (v) => (
    <ObsidianVaultTree
      title="Workshop Vault"
      items={sampleVault}
      stage={v.stage as number}
      legend={v.showLegend ? "Highlighted = created for you" : null}
      accent={v.accent as ChromeAccent}
    />
  ),
};
