import AssistantWidget, { type WidgetMessage } from "./chrome";
import type { Demo } from "../_shared/gallery";

/**
 * The assistant is a feature inside a product — here, a logistics ops dashboard.
 * The faint backdrop sells "we added this to our app", not "this is an AI app".
 * Conversation lands an answer plus a next action, not a chore.
 */
export const sampleMessages: WidgetMessage[] = [
  { role: "user", text: "Which shipments are at risk this week?" },
  {
    role: "assistant",
    text: "Three are trending late: NW-4821 (customs hold), NW-4830 (carrier delay), NW-4855 (weather). NW-4821 is the only one with a customer SLA attached.",
    sources: ["shipments", "SLA policy"],
  },
  { role: "user", text: "Draft the heads-up to the NW-4821 customer." },
  {
    role: "assistant",
    text: "Done — a two-line note flagging the customs hold and a revised ETA of Thursday. It pulls the contact from the account record.",
    action: "Review draft",
  },
];

/** A faint SaaS surface behind the widget, so it reads as "inside a product". */
function DashboardBackdrop() {
  return (
    <div className="h-full w-full p-6 select-none">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-8 rounded-lg bg-foreground/10" />
        <div className="h-3 w-32 rounded bg-foreground/10" />
        <div className="ml-auto h-3 w-20 rounded bg-foreground/10" />
      </div>
      <div className="grid grid-cols-3 gap-4 mb-4">
        {["Active", "In transit", "Delivered"].map((k) => (
          <div key={k} className="rounded-xl border border-border/60 p-4">
            <div className="text-[11px] text-muted-foreground/60 mb-2">{k}</div>
            <div className="h-6 w-16 rounded bg-foreground/10" />
          </div>
        ))}
      </div>
      <div className="rounded-xl border border-border/60 p-4 space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="h-3 w-24 rounded bg-foreground/10" />
            <div className="h-3 w-40 rounded bg-foreground/5" />
            <div className="ml-auto h-3 w-16 rounded bg-foreground/10" />
          </div>
        ))}
      </div>
    </div>
  );
}

export const demo: Demo = {
  stageWidth: 760,
  knobs: [
    { name: "defaultOpen", label: "Panel open", type: "boolean", default: true },
    { name: "streaming", label: "Streaming reply", type: "boolean", default: false },
    { name: "showBackdrop", label: "App backdrop", type: "boolean", default: true },
    { name: "side", label: "Side", type: "select", options: ["right", "left"], default: "right" },
    {
      name: "accent", label: "Accent", type: "select",
      options: ["purple", "blue", "emerald", "orange", "rose"], default: "purple",
    },
  ],
  render: (v) => (
    <AssistantWidget
      title="Ops Copilot"
      subtitle="Northwind Logistics"
      messages={sampleMessages}
      suggestions={["Delayed shipments", "This week's SLAs", "Summarise account"]}
      defaultOpen={v.defaultOpen as boolean}
      streaming={v.streaming as boolean}
      side={v.side as "right"}
      accent={v.accent as "purple"}
      backdrop={v.showBackdrop ? <DashboardBackdrop /> : null}
    />
  ),
};
