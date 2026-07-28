# recorder-device

Pocket voice recorder — matte card, slide cover, one button, status strip.

**App evoked:** Plaud Note (pocket recorder) · **Interactivity:** static · **Instances:** multi

## Copy in

`registry/recorder-device/chrome.tsx` — no shared dependency.

## The registry's first piece of hardware

Everything else here is a screen. This is an object, and it earns a place for
the same reason the app frames do: a slide about capture wants the **thing in
your pocket**, not another window. Drawing one per deck is exactly how four
`TerminalMockup` files happened.

It is drawn entirely in CSS — the carbon weave is a pair of repeating gradients
— so there is no image asset to ship, it stays sharp at any projector
resolution, and `state` recolours it.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `state` | `RecorderState` | `"recording"` | `idle` · `recording` · `paused` · `syncing` |
| `elapsed` | `string` | — | Strip clock. Falls back to the state's own label. |
| `battery` | `number` | `84` | 0–100. Drives the glyph fill and the figure. |
| `level` | `number` | `70` | 0–100 input level. Scales the meter. |
| `bars` | `number` | `14` | Meter bar count. |
| `brand` | `string` | `"RECORDER"` | Wordmark on the body. |
| `caption` | `string` | — | Line under the device. |
| `width` | `number` | `220` | Height follows the card ratio. |

`state` drives four things at once — button ring, button centre, strip text and
meter colour — so you never have to colour-match by hand. `idle` and `syncing`
flatten the meter to a dead level, because a recorder that is not recording
should not look like it is.

## The meter is seeded, not random

`Math.random()` in a render body re-rolls on every render — the harvested
waveform in `audio-briefing` visibly boiled at 20fps before it was fixed. Bar
heights come from a `mulberry32` PRNG seeded on `(bars, level)` inside a
`useMemo`, so the same props always draw the same meter and it is stable across
re-renders and screenshots.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Everything | **Static.** No state, no handlers, no timers. |
| Meter, button | **Decorative.** `level` is a prop, not live audio. |

Screenshot-safe. There is deliberately **no pulsing record light** — a red dot
blinking through a whole talk pulls every eye in the room away from you. If you
want motion, drive `level` from the parent and let the meter follow.

## Not modelled

No slide-cover animation, no charging state, no storage-full warning, no
Bluetooth pairing indicator, no button press, no screen-off state.

## Fidelity

`brand` defaults to a generic `"RECORDER"` wordmark. Set a real product name
only when the slide is genuinely about that product — the same rule
`transcript-list` follows. The silhouette, the weave, the single round button
and the narrow status strip are what make it recognisable; the wordmark is not
doing that work.

## Harvest notes

New — not harvested. Nothing in the vision-site decks drew hardware; recording
scenes all began at a transcript that had already appeared from nowhere.
