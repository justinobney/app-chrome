import EventModel, { type EMFrame, type EMNode } from "./chrome";
import type { Demo } from "../_shared/gallery";

/**
 * A generic **Pilot → Deal** slice — the sales spine an Attio/CRM record stores
 * instances of, here shown as the *types*: an event model is a schema, not a
 * ledger of rows, so there are deliberately no account or person names on it.
 * Aspirational read models ("which pilots are converting", "forecast under two
 * close plans"), one automation, and two honest gaps left for the SME.
 */

const FRAMES: EMFrame[] = [
  { title: "New opportunity", actor: "Owner" },
  { title: "Discovery", actor: "Owner" },
  { title: "Pilot", actor: "System" },
  { title: "Approval", actor: "Owner" },
  { title: "Outcome", actor: "Owner" },
];

const NODES: EMNode[] = [
  // Screens
  { id: "New Opportunity", kind: "screen", column: 0, note: "Deal desk form", connects: ["CreateOpportunity"] },
  { id: "Pipeline Board", kind: "screen", column: 1, note: "reads Pipeline", connects: ["Pipeline"] },
  { id: "Approval Queue", kind: "screen", column: 3, note: "reads Pending Deals", connects: ["PendingDeals", "ApproveDeal"] },

  // Commands & automation
  { id: "CreateOpportunity", kind: "command", column: 0, guard: "account has no open deal", connects: ["OpportunityCreated"] },
  { id: "LogDiscovery", kind: "command", column: 1, connects: ["DiscoveryLogged"] },
  { id: "StartPilot", kind: "command", column: 2, guard: "discovery complete · scope agreed", connects: ["PilotStarted"] },
  { id: "AutoNudgeStalled", kind: "automation", column: 2, note: "on PilotStalled → nudge the owner once", connects: ["PilotStalled"] },
  { id: "ApproveDeal", kind: "command", column: 3, guard: "pilot metrics met · pricing signed off", connects: ["DealApproved"] },
  { id: "RecordOutcome", kind: "command", column: 4, connects: ["DealWon", "DealLost"] },

  // Events (the ledger)
  { id: "OpportunityCreated", kind: "event", column: 0, schema: "{deal-id, account, owner, source}", connects: ["Pipeline"] },
  { id: "DiscoveryLogged", kind: "event", column: 1, schema: "{deal-id, needs, budget?}", gap: "budget captured here or at pricing?", connects: ["Pipeline"] },
  { id: "PilotStarted", kind: "event", column: 2, schema: "{deal-id, scope, success-metrics}", connects: ["PilotScorecard"] },
  { id: "PilotStalled", kind: "event", column: 2, note: "×N · no activity in 14 days", connects: ["PilotScorecard"] },
  { id: "DealApproved", kind: "event", column: 3, connects: ["PendingDeals", "Forecast"] },
  { id: "DealWon", kind: "event", column: 4, schema: "{deal-id, amount, term}", connects: ["Forecast"] },
  { id: "DealLost", kind: "event", column: 4, note: "×N", gap: "re-open window before it archives?", connects: ["Forecast"] },

  // Read models
  { id: "Pipeline", kind: "read-model", column: 1, note: "consumes OpportunityCreated, DiscoveryLogged, DealApproved", connects: ["Pipeline Board"] },
  { id: "PilotScorecard", kind: "read-model", column: 2, note: "which pilots are converting" },
  { id: "PendingDeals", kind: "read-model", column: 3, note: "consumes DealApproved" },
  { id: "Forecast", kind: "read-model", column: 4, note: "forecast under two close plans" },
];

const FOCUS: Record<string, string | null> = {
  none: null,
  StartPilot: "StartPilot",
  DealWon: "DealWon",
  Pipeline: "Pipeline",
};

export const demo: Demo = {
  stageWidth: 1120,
  knobs: [
    { name: "interactive", label: "Cross-highlight", type: "boolean", default: true },
    {
      name: "focus", label: "Pin a node", type: "select",
      options: ["none", "StartPilot", "DealWon", "Pipeline"], default: "none",
    },
    { name: "showLegend", label: "Legend", type: "boolean", default: true },
    { name: "showHeader", label: "Title header", type: "boolean", default: true },
  ],
  render: (v) => (
    <EventModel
      frames={FRAMES}
      nodes={NODES}
      eyebrow={v.showHeader ? "Event model · vertical slice" : undefined}
      title={v.showHeader ? "Pilot → Deal" : undefined}
      interactive={v.interactive as boolean}
      selectedId={FOCUS[v.focus as string] ?? null}
      showLegend={v.showLegend as boolean}
    />
  ),
};
