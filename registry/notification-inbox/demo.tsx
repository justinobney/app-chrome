import NotificationInbox, { type InboxNotification } from "./chrome";
import type { Demo } from "../_shared/gallery";

export const sampleNotifications: InboxNotification[] = [
  { kind: "calendar", text: "Standup in 30 minutes", time: "8:30 AM" },
  { kind: "email", text: "Re: Q4 Budget Review", time: "8:22 AM" },
  { kind: "calendar", text: "Partner meeting at 2pm", time: "8:15 AM" },
  { kind: "email", text: "A. Rivera shared a document", time: "8:10 AM" },
  { kind: "reminder", text: "Prepare for client call", time: "7:45 AM" },
  { kind: "message", text: "3 new messages in #incidents", time: "7:40 AM" },
  { kind: "alert", text: "Deploy failed on main", time: "7:12 AM" },
];

export const demo: Demo = {
  stageWidth: 560,
  knobs: [
    { name: "count", label: "Notifications", type: "number", min: 1, max: 7, step: 1, default: 5 },
    { name: "showBadge", label: "Unread badge", type: "boolean", default: true },
    { name: "activeIndex", label: "Focused row", type: "number", min: -1, max: 6, step: 1, default: 0 },
  ],
  render: (v) => {
    const items = sampleNotifications.slice(0, v.count as number);
    return (
      <NotificationInbox
        notifications={items}
        badge={v.showBadge ? `${items.length} unread` : null}
        activeIndex={v.activeIndex as number}
      />
    );
  },
};
