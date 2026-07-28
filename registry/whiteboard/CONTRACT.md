# whiteboard

Collaborative whiteboard: sticky notes and shapes on a dotted canvas.

**App evoked:** FigJam / tldraw · **Interactivity:** static · **Instances:** multi

## Copy in

`registry/whiteboard/chrome.tsx` — no shared dependency.

## The missing freeform canvas

Nothing in the registry held a 2-D canvas. Everything here is absolutely
positioned on a percentage grid, so a slide places notes exactly — and an **AI
cluster** (`ai: true` notes) is dashed and tinted so the room can see "the model
drew this part of the board". That's the on-trend beat: the whiteboard filled in
by an agent.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `title` | `string` | `"Untitled board"` | Top bar. |
| `stickies` | `Sticky[]` | `[]` | `{ text, x, y, color?, lead?, ai? }` |
| `connectors` | `Connector[]` | `[]` | `{ from:[x,y], to:[x,y] }` — dashed lines. |
| `cursors` | `Cursor[]` | `[]` | `{ name, x, y, color? }` — collaborator pointers. |
| `collaborators` | `{ name, color? }[]` | `[]` | Top-bar avatars. |
| `height` | `number` | `560` | |

All positions are **percentages of the canvas** (0–100), so a board scales with
the frame. `Sticky.lead` makes a heading note; `ai` gives it a dashed outline and
a sparkle. Colour is a fixed sticky palette (`yellow` · `pink` · `blue` ·
`green` · `violet` · `gray`) read from one static map — never `outline-${color}`.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Everything | **Static.** No state, no handlers, no timers. |
| Tool rail, cursors, connectors | **Decorative.** |

It's a still of a board, not an editor — no drag, no draw. Screenshot-safe.
Cursors and the collaborator avatars are what sell "multiplayer"; they don't move.

## Not modelled

No panning/zoom, no real drawing or shape tools, no sticky editing, no live
cursor motion, no comments, no frames/sections, no image or embed nodes.

## Fidelity

No product marks. The recognisable parts are the dot grid, the floating left tool
rail, coloured stickies, dashed connectors, and named collaborator cursors — the
shared FigJam/tldraw grammar without a logo.

## Harvest notes

New — not harvested. Filed under `Creative` beside `photoshop` (the other visual
canvas), not in an AI group, because a whiteboard is a canvas first; the AI
cluster is a mode, not its identity.
