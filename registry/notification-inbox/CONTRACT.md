# notification-inbox

Notification-centre panel with an unread badge and typed rows.

**App evoked:** Gmail / macOS notification centre · **Interactivity:** static · **Instances:** multi

## Copy in

`registry/notification-inbox/chrome.tsx` — no shared dependency.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `title` | `string` | `"Notifications"` | Header text. |
| `notifications` | `InboxNotification[]` | — | `{ id?, kind, text, time }` |
| `badge` | `string \| null` | — | Right-hand pill, e.g. `"5 unread"`. `null` hides it. |
| `activeIndex` | `number` | `0` | Row rendered as focused. `-1` for none. |
| `onSelect` | `(notification, index) => void` | — | Makes rows clickable. |

`kind` drives both the icon and its colour wash:

| `kind` | Icon | Wash |
| --- | --- | --- |
| `calendar` | Calendar | blue |
| `email` | Mail | amber |
| `reminder` | Bell | purple |
| `message` | MessageSquare | emerald |
| `alert` | AlertTriangle | rose |

`time` is free-form and rendered as-is.

**`badge` is not derived from the list.** It is a separate string, so you can
show "12 unread" over 5 visible rows — which is usually the honest thing on a
"look how much is piling up" slide. It also means you must update it yourself
when you change the fixture.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Row click | **Interactive only if `onSelect` is passed.** Otherwise no hover, no cursor, no button role. |
| `activeIndex` | **Static highlight.** Just a background wash on one row. |
| Everything else | **Static.** No timers, no arrival animation. |

If you want notifications to *land* one by one during a talk, wrap in your own
timer and grow the `notifications` array — this component intentionally has no
built-in reveal, because unlike a terminal there's no natural ordering to it.

## Harvest notes

From the left-hand panel of
`workshops-hub ai-assistant/components/theday/scenes/MorningChaosScene.tsx`,
where it was a module-level `notifications` const inside the scene. The original
`type` field was an untyped string with three cases; it is now the `kind` union
with five, and unknown kinds fall back to `alert` rather than rendering an
iconless row.

The scene's "scattered thought bubbles" block below the panel was **not**
harvested — that's slide argument, not app chrome.
