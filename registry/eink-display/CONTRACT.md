# eink-display

Ambient e-ink briefing surface — a greyscale panel the agent refreshes.

**App evoked:** TRMNL / smart e-ink display · **Interactivity:** static · **Instances:** multi

## Copy in

`registry/eink-display/chrome.tsx` — no shared dependency. You supply a badge
icon (a lucide component), so `lucide-react` is the only import beyond `cn`.

## The third ambient surface

`recorder-device` captures, `audio-briefing` plays back, this is the
**glanceable** output — your day on the desk, refreshed while you slept. It is
the "so it's just there, always, updating itself" beat that a laptop window
can't carry.

## Greyscale is the identity, not a theme

E-ink cannot show colour, so **there is no `accent` prop** and nothing is tinted.
The constraint is the whole point: a colour on this surface would read as "just
a screen". What sells it as e-ink instead is the paper tone, a faint dither dot
texture, the optional refresh ghost, and the hourly-refresh stamp.

It also **does not respond to light/dark mode** — it renders the same in both,
because it is a physical panel, not a webpage. (Most chrome here is theme-aware;
this one deliberately isn't, the same way the terminals are always dark.)

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `heading` | `string` | — | Big top-left line, e.g. "Friday". |
| `subheading` | `string` | — | Under it, e.g. "July 24". |
| `BadgeIcon` | `ComponentType` | — | Top-right glyph — pass a lucide icon. |
| `badge` | `string` | — | Top-right figure, e.g. "72°". |
| `brief` | `string` | — | One-line summary across the top. |
| `sections` | `EinkSection[]` | `[]` | `{ label, items }`, laid out two-up. |
| `updated` | `string` | — | Footer stamp, e.g. "Updated 6:00 AM". |
| `bezel` | `boolean` | `true` | The matte device surround. |
| `ghosting` | `boolean` | `true` | The faint refresh smear. |
| `width` | `number` | `460` | Screen width; height is a 3:2 panel. |

`EinkItem`: `{ lead?, text, done?, emphasis? }`. `lead` is the left column — a
time, a `○`/`✓` glyph, a bullet. `done` strikes it through; `emphasis` bolds it.
**Both are explicit fields** — the "about to slip" line is not detected from the
text, it is marked.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Everything | **Static.** No state, no handlers, no timers. |

E-ink doesn't animate, and the component leans all the way into that — there is
not even a ghosting *animation*, just a static smear texture. Screenshot-safe by
its nature.

## Not modelled

No partial-refresh flash, no touch, no charging state, no multiple screens/
plugins, no real weather, no page rotation. It is one rendered frame of an
always-on panel.

## Fidelity

No product marks. The recognisable parts are the paper tone, the two-column
glance layout, the dither, and the refresh stamp — the shared look of every
e-ink dashboard, not one product's.

## Harvest notes

New — not harvested, and the registry's first deliberately colourless surface.
