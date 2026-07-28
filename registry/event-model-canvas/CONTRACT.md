# event-model-canvas

The **infinite-canvas / FigJam** rendering of an Event Modeling board — freeform
stickies on a dotted canvas, one `Time →` axis, curved connectors, and a
click-to-light slice highlight.

**App evoked:** Event Modeling (the methodology) · **Interactivity:** interactive · **Instances:** single

## Copy in

`registry/event-model-canvas/chrome.tsx` — no shared dependency.

## The freeform sibling of `event-model`

Same notation, different claim. `event-model` is the dense, legible **grid**;
this is the **episodic** view — the movie, the story you can talk through. Keep
both: a slide picking the canvas is arguing that the model is a narrative, not a
table. Ported from an approved design artifact, grounded in silo's SB-11 board
and Adam Dymitruk's notation.

## The colours are the notation

`kind` drives the sticky fill — blue command, amber event, lime view, orange
external, a wireframe screen, a gear automation. It's structural, never inferred
from text, so there is **no `accent` prop** (as with `event-model`, `video-call`,
`voice-orb`). Recolouring the stickies would break the grammar.

## Layout is data

A freeform canvas can't place itself, so the author supplies coordinates — the
same contract as `vision-detect` and `whiteboard`:

- Each node has an `x` (canvas px, its centre) and a `band` key.
- `bands` maps each key to a `y`, an optional hand-lettered swimlane `label`, and
  `divider` (the dotted line above an event lane).
- `width`/`height`/`axisY` size the scroll surface and place the `Time →` line.

Positioning is inline style because coordinates aren't Tailwind classes. The
marker font (`Bradley Hand`/`Marker Felt`) is a **system stack, not a webfont** —
it hand-letters the labels on a Mac and degrades to a cursive elsewhere.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `nodes` | `CanvasNode[]` | — | `id`, `kind`, `x`, `band`; plus `label`/`coord`/`chart`/`spec`/`connects`. |
| `bands` | `EMBand[]` | — | `key`→`y`, optional `label`, `divider`. |
| `edges` | `[string,string][]` | from `connects` | Source→target wires. |
| `width` / `height` | `number` | — | The scroll surface. |
| `axisY` | `number` | — | Y of the `Time →` line. |
| `axisLabel` | `string` | `"Time →"` | |
| `specs` | `SpecCard[]` | — | The four spec-type legend cards (State Change / View / External In / Out). Omit to hide. |
| `showLegend` | `boolean` | `true` | The cycle + colour key. |
| `interactive` | `boolean` | `true` | Hover-preview + click-to-pin. `false` freezes to `selectedId`. |
| `selectedId` | `string \| null` | `null` | Initial pinned node / the frozen one. |
| `onSelect` | `(id \| null) => void` | — | Fires on pin/unpin. |

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Hover a sticky | Previews its slice — the node + everything it connects to stay vivid, the rest greys out (`grayscale` + fade) and the connecting wires light. |
| Click a sticky | Pins that slice. Click it again, another node, or empty canvas to release. Fires `onSelect`. |
| Focused node with a `spec` | A floating tag names the spec type and the matching legend card lights — the "which spec is this?" answer. |
| `interactive={false}` | Freezes to `selectedId`. Screenshot-safe. |

Edges are explicit one-hop data, never derived from names — the same discipline
as `event-model` and `skill-file`.

## Not modelled

No pan/zoom, no drag-to-reposition, no edge routing around obstacles (curves are
simple beziers between node centres), no transitive slice (one hop only). The
canvas renders exactly the nodes and edges you pass at the coordinates you give.

## Fidelity

No product marks. The recognisable parts are the Event Modeling grammar on a
whiteboard — the single timeline, actor lanes with wireframe screens, gear
automations, orange events in context lanes, curved connectors, and the four
specs in the legend. It evokes the method, not any one tool.

## Harvest notes

New — ported from an approved Claude artifact
(`event-model-canvas` design exploration, 2026-07-25), itself grounded in silo's
studio Event Model board (SB-11) and Adam Dymitruk's Event Modeling. Filed under
`Knowledge & notes` beside its grid sibling `event-model`. The demo is the
reference booking domain (types only, no client) so it exercises every feature.
