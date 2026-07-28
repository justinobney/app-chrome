# video-call

Video call with the notetaker bot shown as a participant.

**App evoked:** Google Meet · **Interactivity:** static · **Instances:** multi

## Copy in

`registry/video-call/chrome.tsx` + `registry/_shared/people.tsx`

## The bot is the point

A recording bot sitting in the call next to the humans is an ordinary meeting
now, and no stock mockup shows it. Everything here is arranged so a room can
tell at a glance **who is a person and what is software**:

- Bot tiles get a **dashed frame**, a bot glyph instead of initials, and a red
  recording caption — readable from the back row without the label.
- The people panel lists humans under `peopleLabel`, then a separate
  `botsLabel` section. Two headings, not one mixed list.
- Bot rows have no mic icon, because "muted" is meaningless for software.

`bot: true` is a **field on the participant**, not a name check. A component
that guessed by matching "Notetaker" in the name would be the same defect as
the `event.summary.includes("Acme")` colouring this registry was built to fix.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `participants` | `Participant[]` | — | See below. |
| `meetingName` | `string` | `"Team call"` | |
| `meetingCode` | `string` | — | Mono sub-label, e.g. `"qtr-pxbd-nvs"`. |
| `elapsed` | `string` | — | Top-right clock. |
| `recording` | `boolean` | `true` | Red REC pill. |
| `recordingLabel` | `string` | `"Recording"` | |
| `spotlight` | `string` | — | Participant **name** to feature large. |
| `showPeoplePanel` | `boolean` | `true` | |
| `peopleLabel` / `botsLabel` | `string` | `"In the call"` / `"Apps & bots"` | Panel headings. |
| `height` | `number` | `560` | |

`Participant`: `{ name, color?, muted?, speaking?, self?, bot?, note? }`.
`speaking` draws a ring in the participant's own colour. `note` is the
people-panel sub-label ("Host", "Recording · transcribing").

## Layout switches on `spotlight`

Without it, tiles fill a grid whose column count steps 1 → 2 → 3 → 4 as the
roster grows (static classes — Tailwind cannot see `grid-cols-${n}`). With it,
the named participant goes large and everyone else drops to a strip underneath.

Spotlighting **the bot** is a legitimate and slightly unsettling slide: the
software is the thing on screen and the people are the strip.

## No accent prop

Unlike most chrome here, colours are **semantic**: red is leave and record,
zinc is an inactive control. Recolouring them would break what the frame says.
Participant colour comes from `_shared/people.tsx` instead.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Everything | **Static.** No state, no handlers, no timers. |
| Controls, spotlight | **Decorative** — spotlight is a prop, not a click. |

Screenshot-safe, and safe to leave on screen. There is deliberately no pulsing
recording dot: a red dot that blinks through your whole talk is a distraction,
and `animate` + a suppressed animation is how content ends up invisible.

## Not modelled

No real video, no camera-off vs no-camera distinction, no chat panel content,
no captions overlay, no hand-raise queue, no grid pagination, no self-view PiP.

## Fidelity

No product marks and no Google colours — a dark shell, a red leave button, and
a pill-shaped control bar are the recognisable parts. The meeting code format
is the familiar three-groups-of-letters shape without being a real code.

## Harvest notes

New — not harvested. Nothing in the vision-site decks had a call frame; every
meeting scene started at the transcript, which skips the moment the audience
actually recognises.
