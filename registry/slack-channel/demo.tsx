import SlackChannel, { type SlackMessage } from "./chrome";
import type { Demo } from "../_shared/gallery";

/** The "something is on fire" fixture. */
export const incidentThread: SlackMessage[] = [
  {
    id: "1",
    avatar: "🧑‍💼",
    name: "Ops Lead",
    time: "9:47 AM",
    text: "@channel The sentiment classifier is routing complaints to marketing again. A customer got \"Thanks for the kind words!\" in reply to a complaint.",
    reactions: [{ emoji: "😬", count: 6 }],
    replies: 3,
  },
  {
    id: "2",
    avatar: "🧑‍💻",
    name: "Support",
    time: "9:52 AM",
    text: "Just got 4 more. All sarcasm.",
    reactions: [{ emoji: "😬", count: 8 }],
    replies: 12,
  },
  {
    id: "3",
    avatar: "👤",
    name: "Product",
    time: "10:01 AM",
    text: "Can someone look at this ASAP?",
    reactions: [{ emoji: "👀", count: 3 }],
  },
];

/** The "it shipped" fixture. */
export const shipThread: SlackMessage[] = [
  {
    id: "1",
    avatar: "🎉",
    name: "CI Bot",
    time: "2:34 PM",
    text: "Classifier v2.1 deployed. Accuracy: 95.1% (up from 88.6%)",
    reactions: [
      { emoji: "🎉", count: 12 },
      { emoji: "🚀", count: 8 },
    ],
  },
];

export const demo: Demo = {
  stageWidth: 680,
  knobs: [
    { name: "thread", label: "Fixture", type: "select", options: ["incident", "ship"], default: "incident" },
    { name: "animate", label: "Stagger in", type: "boolean", default: false },
    { name: "replay", label: "Replay", type: "action", default: 0 },
  ],
  render: (v) => (
    <SlackChannel
      key={`${v.thread}-${v.animate}-${v.replay}`}
      channel={v.thread === "ship" ? "releases" : "incidents"}
      messages={v.thread === "ship" ? shipThread : incidentThread}
      animate={v.animate as boolean}
    />
  ),
};
