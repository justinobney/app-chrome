# calendar-day

Day view with an hour gutter and events positioned by real times.

**App evoked:** Google Calendar · **Interactivity:** interactive · **Instances:** multi

> Sibling of `agenda-list`. Use `calendar-day` when the *shape of the day* is the
> point (gaps, overlaps, a 4-hour block). Use `agenda-list` when the events need
> to be legible from the back of a room.

## Copy in

1. `registry/_shared/accent.ts`
2. `registry/calendar-day/chrome.tsx`

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `title` | `string` | `"Today's Schedule"` | Header text. |
| `date` | `string` | — | Right-hand header label. |
| `events` | `CalendarEvent[]` | — | See below. |
| `dayStart` | `number` | `8` | First hour shown (24h). |
| `dayEnd` | `number` | `18` | Last hour shown (24h). |
| `hourHeight` | `number` | `36` | Px per hour; sets overall height. |
| `connected` | `boolean` | `true` | `false` renders the empty state. |
| `emptyText` | `string` | `"Calendar not connected"` | Empty-state copy. |
| `highlightedId` | `string \| null` | — | Externally driven highlight. |
| `onEventHover` | `(id \| null) => void` | — | For cross-highlighting another panel. |
| `showDetailCard` | `boolean` | `true` | Hover detail popover. |
| `accent` | `ChromeAccent` | `"orange"` | Header icon and the highlight ring. |

`CalendarEvent`: `{ id, start, end, title, attendees?, description?, color? }`

`start` / `end` are **24-hour `"HH:mm"` strings**, not ISO timestamps or `Date`s.
No timezone can shift a slide out from under you, and `"14:00"` reads correctly
in a diff. `color` is one of `blue | purple | emerald | amber | rose | neutral`
and is per-event — distinct from the chrome `accent`.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Event hover | **Interactive.** Applies the accent ring and, if `showDetailCard`, opens a detail popover with times, attendees, and description. |
| `onEventHover` | Fires with the event id on enter, `null` on leave. Pair with `highlightedId` on a second panel to cross-highlight. |
| `highlightedId` | **Externally driven.** Highlights without a mouse — good for stepping a slide through the day. |
| Empty state | **Static.** `connected={false}` swaps the whole grid. |
| Everything else | **Static.** No timers, no "current time" line. |

**Overlapping events are not laid out side by side.** They stack in DOM order and
the later one wins visually. If a slide needs a genuine double-booking, offset
them by hand with `className` or reach for `agenda-list`.

## Harvest notes

From `workshops-hub ai-assistant/components/theday/mockups/CalendarMockup.tsx`,
which was not reusable in three separate ways:

1. It imported `mockCalendarEvents` directly instead of taking a prop — there was
   no way to show different events.
2. Event colour came from `event.summary.includes("Acme")`. Now a `color` field.
3. Attendee display names came from a hard-coded ladder —
   `if (a.includes("sarah.chen")) return "Sarah Chen"` — mapping fixture emails.
   `attendees` is now already display strings.

Also switched from ISO timestamps + `new Date()` parsing to `"HH:mm"`.
