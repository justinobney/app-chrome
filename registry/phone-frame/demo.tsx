import { Mic, Calendar, MessageSquare } from "lucide-react";
import PhoneFrame from "./chrome";
import { Avatar } from "../_shared/people";
import type { Demo } from "../_shared/gallery";

/**
 * Two arrangements a founder actually sees on a phone — a lock screen the agent
 * posts to, and a thread they text the assistant in. Both live in the demo; the
 * frame stays content-agnostic.
 */

interface Notif {
  app: string;
  Icon: typeof Mic;
  tint: string;
  title: string;
  body: string;
  time: string;
}

const notifs: Notif[] = [
  {
    app: "Day Start", Icon: Mic, tint: "bg-violet-500", time: "now",
    title: "Your morning brief is ready",
    body: "3 meetings today. Two need prep — Northwind wants integration specifics.",
  },
  {
    app: "Calendar", Icon: Calendar, tint: "bg-blue-500", time: "7:02",
    title: "Pricing review moved to 11:00",
    body: "Sarah Chen accepted. Prep note attached to the event.",
  },
  {
    app: "Messages", Icon: MessageSquare, tint: "bg-emerald-500", time: "6:48",
    title: "Priya Raman",
    body: "The churn cohort analysis is in — you'll want to see this before the call.",
  },
];

function LockScreen() {
  return (
    <div className="h-full bg-gradient-to-b from-indigo-500 via-purple-600 to-slate-800 px-4 pt-6 pb-4 flex flex-col text-white">
      <div className="text-center mb-6 shrink-0">
        <div className="text-[13px] font-medium opacity-90">Friday, July 24</div>
        <div className="text-6xl font-light tracking-tight tabular-nums">9:41</div>
      </div>
      <div className="space-y-2.5">
        {notifs.map((n, i) => (
          <div key={i} className="rounded-2xl bg-white/15 backdrop-blur-sm px-3 py-2.5">
            <div className="flex items-center gap-2 mb-1">
              <span className={`w-5 h-5 rounded-md ${n.tint} flex items-center justify-center`}>
                <n.Icon className="w-3 h-3 text-white" />
              </span>
              <span className="text-[11px] font-medium uppercase tracking-wide opacity-80">
                {n.app}
              </span>
              <span className="ml-auto text-[11px] opacity-70">{n.time}</span>
            </div>
            <div className="text-[13px] font-semibold leading-snug">{n.title}</div>
            <div className="text-[12px] opacity-90 leading-snug">{n.body}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface Bubble {
  from: "them" | "me";
  text: string;
}

const thread: Bubble[] = [
  { from: "me", text: "what do I actually need to know before the 11:00?" },
  { from: "them", text: "Northwind pilot review. Sarah owns reporting (6 hrs/Friday — that's the pain). Marcus signs off but wants integration specifics first." },
  { from: "them", text: "Open item on you: send the integration one-pager. Want me to draft it?" },
  { from: "me", text: "yes, draft it" },
  { from: "them", text: "Done — it's in your drafts. Two paragraphs, links their stack." },
];

function Messages() {
  return (
    <div className="h-full flex flex-col bg-card">
      <div className="flex flex-col items-center gap-1 px-4 py-2 border-b border-border shrink-0">
        <Avatar name="Day Start" color="violet" size="md" variant="solid" />
        <span className="text-[12px] font-medium">Day Start</span>
      </div>
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2">
        {thread.map((b, i) => (
          <div key={i} className={b.from === "me" ? "flex justify-end" : "flex justify-start"}>
            <span
              className={
                b.from === "me"
                  ? "max-w-[78%] rounded-2xl rounded-br-md bg-blue-500 text-white px-3 py-2 text-[13px] leading-snug"
                  : "max-w-[78%] rounded-2xl rounded-bl-md bg-muted text-foreground px-3 py-2 text-[13px] leading-snug"
              }
            >
              {b.text}
            </span>
          </div>
        ))}
      </div>
      <div className="px-3 py-2 border-t border-border shrink-0">
        <div className="rounded-full border border-border px-3 py-1.5 text-[13px] text-muted-foreground">
          iMessage
        </div>
      </div>
    </div>
  );
}

export const demo: Demo = {
  stageWidth: 520,
  knobs: [
    {
      name: "screen", label: "Screen", type: "select",
      options: ["Lock screen", "Messages"], default: "Lock screen",
    },
    {
      name: "topStyle", label: "Top", type: "select",
      options: ["island", "notch", "none"], default: "island",
    },
    { name: "width", label: "Width", type: "number", min: 220, max: 380, step: 20, default: 300 },
  ],
  render: (v) => {
    const lock = v.screen === "Lock screen";
    return (
      <PhoneFrame
        width={v.width as number}
        topStyle={v.topStyle as "island"}
        statusTone={lock ? "light" : "dark"}
        showStatusBar={!lock}
        screenClassName={lock ? "bg-slate-800" : "bg-card"}
      >
        {lock ? <LockScreen /> : <Messages />}
      </PhoneFrame>
    );
  },
};
