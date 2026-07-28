import { useState } from "react";
import TranscriptList, { type TranscriptItem } from "./chrome";
import { ACCENT_NAMES, type ChromeAccent } from "../_shared/accent";
import type { Demo } from "../_shared/gallery";

export const sampleTranscripts: TranscriptItem[] = [
  {
    id: "tr_001",
    title: "Partner Discussion — Q1 deliverables",
    duration: "48 min",
    attendees: 3,
    date: "Today",
    badge: "NEW",
    emphasised: true,
  },
  { id: "tr_002", title: "Weekly Team Standup", duration: "22 min", attendees: 6, date: "Today" },
  { id: "tr_003", title: "Vendor Intro Call", duration: "31 min", attendees: 4, date: "Feb 14" },
  { id: "tr_004", title: "Roadmap Review", duration: "55 min", attendees: 5, date: "Feb 13" },
];

/** Selection is local so the gallery shows the row states without extra knobs. */
function Selectable({ connected, accent }: { connected: boolean; accent: ChromeAccent }) {
  const [selected, setSelected] = useState<string | null>("tr_001");
  return (
    <TranscriptList
      appName="Meeting Recorder"
      items={sampleTranscripts}
      connected={connected}
      selectedId={selected}
      onSelect={(item) => setSelected(item.id)}
      accent={accent}
    />
  );
}

export const demo: Demo = {
  stageWidth: 640,
  knobs: [
    { name: "connected", label: "Connected", type: "boolean", default: true },
    { name: "accent", label: "Accent", type: "select", options: ACCENT_NAMES, default: "purple" },
  ],
  render: (v) => (
    <Selectable connected={v.connected as boolean} accent={v.accent as ChromeAccent} />
  ),
};
