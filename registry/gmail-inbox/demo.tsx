import { useState } from "react";
import GmailInbox, { type MailThread } from "./chrome";
import type { Demo } from "../_shared/gallery";

export const sampleThreads: MailThread[] = [
  {
    id: "t1",
    sender: "A. Rivera",
    subject: "Re: Q1 deliverables",
    snippet: "Thanks for sending this over — one question on the timeline…",
    date: "8:22 AM",
    unread: true,
    count: 3,
  },
  {
    id: "t2",
    sender: "Calendar",
    subject: "Invitation: Partner Discussion @ Fri 2:00 PM",
    snippet: "You have been invited to the following event",
    date: "8:15 AM",
    unread: true,
    labels: ["Inbox"],
  },
  {
    id: "t3",
    sender: "J. Okafor",
    subject: "Integration spec draft",
    snippet: "Attaching the first pass — see section 3 for the open questions",
    date: "8:10 AM",
    hasAttachment: true,
    starred: true,
  },
  {
    id: "t4",
    sender: "Meeting Recorder",
    subject: "Your transcript is ready",
    snippet: "Roadmap Review — 55 min, 5 participants",
    date: "Feb 13",
  },
  {
    id: "t5",
    sender: "Billing",
    subject: "Your February invoice",
    snippet: "Invoice #4821 is attached",
    date: "Feb 12",
    hasAttachment: true,
  },
];

/** Tab + selection state live here so the gallery shows the real row states. */
function Interactive({ showTabs, showToolbar }: { showTabs: boolean; showToolbar: boolean }) {
  const [tab, setTab] = useState("Primary");
  const [selected, setSelected] = useState<string | null>(null);
  return (
    <GmailInbox
      threads={sampleThreads}
      tabs={showTabs ? ["Primary", "Promotions", "Social"] : []}
      activeTab={tab}
      onTabChange={setTab}
      showToolbar={showToolbar}
      selectedId={selected}
      onSelect={(t) => setSelected(t.id ?? null)}
    />
  );
}

export const demo: Demo = {
  stageWidth: 820,
  knobs: [
    { name: "showTabs", label: "Category tabs", type: "boolean", default: true },
    { name: "showToolbar", label: "Toolbar", type: "boolean", default: true },
  ],
  render: (v) => (
    <Interactive
      showTabs={v.showTabs as boolean}
      showToolbar={v.showToolbar as boolean}
    />
  ),
};
