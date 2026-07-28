import NotebookLM, { type Source, type NotebookMessage } from "./chrome";
import type { Demo } from "../_shared/gallery";

/**
 * A notebook grounded in the meeting artefacts the rest of the deck produces —
 * transcripts and recaps as sources, a grounded answer that cites them, and the
 * audio overview that becomes the podcast in `media-player`.
 */
export const sampleSources: Source[] = [
  { title: "Pricing review — transcript", type: "audio", selected: true },
  { title: "Northwind — recap", type: "doc", selected: true },
  { title: "Churn cohort analysis", type: "doc", selected: true },
  { title: "Pilot scope draft", type: "doc", selected: true },
  { title: "competitor pricing (web)", type: "web", selected: false },
];

export const sampleMessages: NotebookMessage[] = [
  { role: "user", text: "What's the real blocker on the Northwind pilot?" },
  {
    role: "assistant",
    text: "It's onboarding, not price. The churn analysis shows accounts under three active seats never renewed, and Sarah's six-hours-a-Friday reporting pain is what the pilot has to fix. Marcus won't sign until he has integration specifics — that's the only open blocker.",
    citations: [1, 2, 3],
  },
];

export const demo: Demo = {
  stageWidth: 1120,
  knobs: [
    {
      name: "audioState", label: "Audio overview", type: "select",
      options: ["ready", "generating"], default: "ready",
    },
    {
      name: "accent", label: "Accent", type: "select",
      options: ["blue", "purple", "emerald", "orange", "amber"], default: "blue",
    },
    { name: "height", label: "Height", type: "number", min: 480, max: 860, step: 20, default: 640 },
  ],
  render: (v) => (
    <NotebookLM
      height={v.height as number}
      accent={v.accent as "blue"}
      notebookTitle="Northwind Pilot — research"
      sources={sampleSources}
      messages={sampleMessages}
      audio={{
        title: "Northwind pilot — the state of play",
        meta: "Two hosts · 9 min",
        state: v.audioState as "ready",
      }}
    />
  ),
};
