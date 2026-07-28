import AgendaList, { type AgendaEvent } from "./chrome";
import type { Demo } from "../_shared/gallery";

export const sampleAgenda: AgendaEvent[] = [
  { id: "standup", time: "9:00 AM", title: "Morning Standup", color: "blue" },
  { id: "unknown", time: "11:00 AM", title: "???", color: "neutral", uncertain: true },
  { id: "partner", time: "2:00 PM", title: "Partner — Partnership", color: "purple" },
  { id: "eod", time: "4:30 PM", title: "EOD Review", color: "emerald" },
];

export const demo: Demo = {
  stageWidth: 560,
  knobs: [
    { name: "showMeta", label: "Header date", type: "boolean", default: false },
    { name: "uncertain", label: "Show the '???' event", type: "boolean", default: true },
  ],
  render: (v) => (
    <AgendaList
      events={v.uncertain ? sampleAgenda : sampleAgenda.filter((e) => !e.uncertain)}
      meta={v.showMeta ? "Feb 15, 2026" : undefined}
    />
  ),
};
