import EvalRunner, { type EvalCase } from "./chrome";
import type { Demo } from "../_shared/gallery";

/**
 * Evals for the extractor built in `ai-playground` — the same feature, now under
 * test. One real failure, because a suite that's all-green teaches nothing about
 * why you run it.
 */
export const sampleCases: EvalCase[] = [
  {
    name: "Extracts a stated metric",
    status: "pass",
    score: 1,
    input: "Sarah: reporting takes me six hours every Friday.",
    expected: "Sarah Chen — reporting ~6 hrs/Friday",
    got: "Sarah Chen — “Weekly reporting takes ~6 hours every Friday.”",
  },
  {
    name: "Tags the right account",
    status: "pass",
    score: 1,
  },
  {
    name: "Detects a stage change",
    status: "pass",
    score: 0.95,
    note: "Correct stage, phrasing differs from the reference. Graded pass.",
  },
  {
    name: "Refuses to infer unstated facts",
    status: "fail",
    score: 0.4,
    input: "Marcus: I'll need to check with my team.",
    expected: "(no update — nothing decided)",
    got: "Marcus Rivera — “Will approve after checking with team.”",
    note: "Model inferred approval intent that was never stated. This is the case that matters — it's why the system prompt says “never infer”.",
  },
  {
    name: "Handles an empty transcript",
    status: "pass",
    score: 1,
  },
  {
    name: "Splits multi-fact turns",
    status: "partial",
    score: 0.7,
    note: "Caught two of three facts in a run-on sentence; missed the pricing aside.",
  },
];

export const demo: Demo = {
  stageWidth: 820,
  knobs: [
    { name: "showRun", label: "Run button", type: "boolean", default: true },
    {
      name: "accent", label: "Accent", type: "select",
      options: ["blue", "purple", "emerald", "orange", "amber"], default: "blue",
    },
    { name: "height", label: "Height", type: "number", min: 360, max: 720, step: 20, default: 520 },
  ],
  render: (v) => (
    <EvalRunner
      height={v.height as number}
      accent={v.accent as "blue"}
      suite="Recap → CRM extractor"
      model="claude-opus-4-8"
      cases={sampleCases}
      duration="3.2s"
      showRun={v.showRun as boolean}
    />
  ),
};
