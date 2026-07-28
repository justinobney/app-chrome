import AiPlayground, { type Turn, type Param } from "./chrome";
import type { Demo } from "../_shared/gallery";

/**
 * A real axis-2 task: turning a meeting recap into structured CRM updates. It
 * ties the playground to the same pipeline the rest of the deck shows — this is
 * the feature being built before it lands in `assistant-widget` or `crm-record`.
 */
export const sampleSystem =
  "You extract CRM updates from meeting transcripts. Return only facts stated in the transcript, each tagged with the person or account it belongs to. Never infer.";

export const sampleTurns: Turn[] = [
  {
    role: "user",
    text: "Transcript:\nSarah: weekly reporting takes me about six hours every Friday.\nMarcus: I need the integration specifics before I can sign off.\nAlex: agreed, four-week pilot starting the first.",
  },
  {
    role: "assistant",
    text: "3 updates:\n• Sarah Chen — “Weekly reporting takes ~6 hours every Friday.”\n• Marcus Rivera — “Needs integration specifics before sign-off.”\n• Northwind Logistics — Stage → Pilot (4 weeks, starts the 1st).",
  },
];

export const sampleParams: Param[] = [
  { label: "Temperature", value: 0.2, display: "0.2" },
  { label: "Max tokens", display: "1024" },
  { label: "Top P", value: 1, display: "1.0" },
  { label: "Stop sequences", display: "none" },
];

export const demo: Demo = {
  stageWidth: 1000,
  knobs: [
    {
      name: "temperature", label: "Temperature", type: "number",
      min: 0, max: 100, step: 5, default: 20,
    },
    { name: "streaming", label: "Streaming", type: "boolean", default: false },
    { name: "running", label: "Running", type: "boolean", default: false },
    { name: "showGetCode", label: "Get code button", type: "boolean", default: true },
    {
      name: "accent", label: "Accent", type: "select",
      options: ["orange", "blue", "purple", "emerald", "amber"], default: "orange",
    },
    { name: "height", label: "Height", type: "number", min: 460, max: 820, step: 20, default: 620 },
  ],
  render: (v) => {
    const t = (v.temperature as number) / 100;
    const params: Param[] = [
      { label: "Temperature", value: t, display: t.toFixed(1) },
      ...sampleParams.slice(1),
    ];
    return (
      <AiPlayground
        height={v.height as number}
        accent={v.accent as "orange"}
        name="recap → CRM updates"
        model="claude-opus-4-8"
        system={sampleSystem}
        turns={sampleTurns}
        params={params}
        streaming={v.streaming as boolean}
        running={v.running as boolean}
        showGetCode={v.showGetCode as boolean}
      />
    );
  },
};
