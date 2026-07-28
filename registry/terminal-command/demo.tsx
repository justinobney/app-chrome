import TerminalCommand, { type CommandStatus, type ShellOS } from "./chrome";
import { ACCENT_NAMES, type ChromeAccent } from "../_shared/accent";
import type { Demo } from "../_shared/gallery";

export const demo: Demo = {
  stageWidth: 720,
  knobs: [
    { name: "os", label: "Shell", type: "select", options: ["mac", "linux", "windows"], default: "mac" },
    { name: "status", label: "Status", type: "select", options: ["idle", "running", "success", "error"], default: "success" },
    { name: "showCopy", label: "Copy button", type: "boolean", default: true },
    { name: "accent", label: "Accent", type: "select", options: ACCENT_NAMES, default: "emerald" },
  ],
  render: (v) => (
    <TerminalCommand
      title="Terminal"
      command="npm install -g @anthropic-ai/claude-code"
      output={[
        "added 148 packages in 6s",
        "",
        "run `claude` to get started",
      ]}
      os={v.os as ShellOS}
      status={v.status as CommandStatus}
      showCopy={v.showCopy as boolean}
      accent={v.accent as ChromeAccent}
    />
  ),
};
