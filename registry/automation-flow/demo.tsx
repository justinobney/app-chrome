import { Mic, Sparkles, Users, Bell } from "lucide-react";
import AutomationFlow, { type FlowStep } from "./chrome";
import type { Demo } from "../_shared/gallery";

/**
 * The automation the rest of the deck keeps referring to — "the day-start
 * automation" that writes to the CRM. Here it is as a no-code flow, so a room
 * sees there's no magic: a trigger, a model step, a couple of writes.
 */
export const sampleSteps: FlowStep[] = [
  {
    kind: "trigger",
    app: "Fireflies",
    appColor: "amber",
    Icon: Mic,
    title: "New meeting recording",
    detail: "Fires when a recording finishes processing and a transcript is available.",
  },
  {
    kind: "ai",
    Icon: Sparkles,
    title: "Extract CRM updates from the transcript",
    detail: "Claude reads the transcript and returns structured updates — facts only, each tagged to a person or account. Never infers.",
  },
  {
    kind: "filter",
    title: "Only continue if updates were found",
    detail: "Stops the run when the model returns an empty list, so nothing empty gets written.",
  },
  {
    kind: "action",
    app: "Attio",
    appColor: "blue",
    Icon: Users,
    title: "Append updates to the account record",
    detail: "Each update becomes a timeline entry on the matching account, marked as automated.",
  },
  {
    kind: "action",
    app: "Slack",
    appColor: "violet",
    Icon: Bell,
    title: "Post a one-line summary to #deals",
    detail: "So the team sees what moved without opening the CRM.",
  },
];

export const demo: Demo = {
  stageWidth: 720,
  knobs: [
    { name: "enabled", label: "Enabled", type: "boolean", default: true },
    { name: "defaultExpanded", label: "Steps expanded", type: "boolean", default: false },
    { name: "showAdd", label: "Editing (add-step affordances)", type: "boolean", default: true },
    {
      name: "accent", label: "Accent", type: "select",
      options: ["orange", "purple", "blue", "emerald", "amber"], default: "orange",
    },
    { name: "height", label: "Height", type: "number", min: 420, max: 820, step: 20, default: 640 },
  ],
  render: (v) => (
    <AutomationFlow
      height={v.height as number}
      accent={v.accent as "orange"}
      name="Meeting → CRM"
      enabled={v.enabled as boolean}
      steps={sampleSteps}
      showAdd={v.showAdd as boolean}
      defaultExpanded={v.defaultExpanded as boolean}
    />
  ),
};
