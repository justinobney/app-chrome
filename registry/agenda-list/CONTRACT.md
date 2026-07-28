# agenda-list

Day agenda as a stacked list with colour bars.

**App evoked:** Google Calendar (agenda view) · **Interactivity:** static · **Instances:** multi

> Sibling of `calendar-day`. This one is legible at distance; that one shows the
> shape of the day.

## Copy in

`registry/agenda-list/chrome.tsx` — no shared dependency, no accent module.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `title` | `string` | `"Today's Calendar"` | Header text. |
| `events` | `AgendaEvent[]` | — | `{ id?, time, title, color?, uncertain? }` |
| `meta` | `string` | — | Right-hand header label. |
| `selectedId` | `string \| null` | — | Applies a focus ring. |
| `onSelect` | `(event, index) => void` | — | Makes rows clickable. |

`time` is free-form and rendered as-is (`"9:00 AM"`), because this view never
does layout maths on it. `color` is `blue | purple | emerald | amber | rose |
neutral`.

### The `uncertain` flag

Renders the row dashed, dims the title, and adds an amber warning icon. It exists
for the "what even is this meeting?" beat — an event on your calendar you have no
context for. It is the visual argument the slide is making, so it stayed a
first-class field rather than becoming a `className`.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Row click | **Interactive only if `onSelect` is passed.** Without it, no cursor change, no hover state, no `role="button"` — it stays honestly static. |
| `selectedId` | **Externally driven.** Focus ring only. |
| Everything else | **Static.** No timers. |

Safe to leave on screen indefinitely.

## Harvest notes

From the right-hand panel of
`workshops-hub ai-assistant/components/theday/scenes/MorningChaosScene.tsx`,
where it was a module-level `calendarPeek` const inside the scene — never a
component. Colours were raw Tailwind strings (`"bg-blue-500"`) on the data; they
are now a `color` union so fixtures can't emit an arbitrary class.
