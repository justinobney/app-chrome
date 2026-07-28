import TerminalNarrative, { type TerminalLine } from "./chrome";
import { ACCENT_NAMES, type ChromeAccent } from "../_shared/accent";
import type { Demo } from "../_shared/gallery";

export const sampleRun: TerminalLine[] = [
  { type: "command", text: "npx eval run --suite sentiment" },
  { type: "output", text: "Loading 240 labelled examples…" },
  { type: "progress", percent: 40 },
  { type: "progress", percent: 100 },
  { type: "info", text: "Scoring against the held-out split" },
  { type: "result", label: "Baseline", value: "88.6%" },
  { type: "result", label: "Optimised", value: "95.1%", highlight: true },
  { type: "success", text: "24 tests passed" },
  { type: "error", text: "1 case still failing: nested sarcasm" },
];

export const demo: Demo = {
  stageWidth: 720,
  knobs: [
    { name: "animate", label: "Reveal lines", type: "boolean", default: true },
    { name: "animationDelay", label: "Delay (ms)", type: "number", min: 40, max: 600, step: 20, default: 220 },
    { name: "showTrafficLights", label: "Traffic lights", type: "boolean", default: true },
    { name: "accent", label: "Accent", type: "select", options: ACCENT_NAMES, default: "emerald" },
    { name: "replay", label: "Replay", type: "action", default: 0 },
  ],
  render: (v) => (
    <TerminalNarrative
      title="eval"
      lines={sampleRun}
      animate={v.animate as boolean}
      animationDelay={v.animationDelay as number}
      showTrafficLights={v.showTrafficLights as boolean}
      accent={v.accent as ChromeAccent}
      replayKey={v.replay as number}
    />
  ),
};
