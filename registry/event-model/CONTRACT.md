# event-model

The four-lane **Event Modeling** board — Screens · Commands & automation ·
Events · Read models, time left-to-right in command-centred frames.

**App evoked:** Event Modeling (the methodology) · **Interactivity:** interactive · **Instances:** single

## Copy in

`registry/event-model/chrome.tsx` — no shared dependency.

## Why it exists

It's a distinct *class* of knowledge surface, which is why it files beside
Obsidian (files you own), Notion (pages you configure) and NotebookLM (grounded
research): the event model is the **spec the machine holds you to**. Put one on a
slide and you're arguing that the durable artifact isn't the doc — it's the
model, and every screen, plan and report is a projection of it.

## The colours are the notation

`kind` drives colour, because in Event Modeling colour *is* meaning — blue
command, amber event, emerald read model, violet automation, cyan query, and a
dashed neutral screen. That's a structural field, not text inference, so it never
trips the "no domain logic in styling" rule. There is **no `accent` prop** (same
as `video-call` and `voice-orb`): recolouring the lanes would break the grammar.
The one amber band behind the Events lane is the **ledger** — the recorded facts
everything else projects from.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `frames` | `EMFrame[]` | — | One per column, in time order (`title`, optional `actor` badge). |
| `nodes` | `EMNode[]` | — | Placed by `column` + `kind`→lane. |
| `lanes` | `EMLane[]` | four defaults | Rarely overridden; the ledger lane carries the amber band. |
| `eyebrow` / `title` | `string` | — | Optional header. |
| `highlightIds` | `string[]` | `[]` | Static emphasis — light these without interaction. |
| `selectedId` | `string \| null` | `null` | Initial pinned node (or the frozen one when `interactive={false}`). |
| `onSelect` | `(id \| null) => void` | — | Fires on pin/unpin. |
| `interactive` | `boolean` | `true` | Hover-preview + click-to-pin. `false` freezes to `selectedId`. |
| `showLegend` | `boolean` | `true` | |
| `minWidth` | `number` | `940` | The horizontal-scroll canvas width. |

### `EMNode`

`id` (mono, referenced by `connects`), `kind`, optional `label`, `column`,
`guard` (→ `⊘ guard …` chip), `gap` (→ `? …` chip, an SME open question),
`schema` (mono payload line), `note`, and `connects` (ids this node relates to —
the cross-highlight edges).

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Hover a card | Previews its cluster — the node and everything it `connects` to light up, the rest dims. |
| Click a card | Pins that highlight (click again, or another card, to move it). Fires `onSelect`. |
| `interactive={false}` | Freezes to `selectedId` / `highlightIds`. Screenshot-safe, no cursor. |
| `highlightIds` | Static emphasis without any pin — for a pre-lit slide. |

Edges are **explicit data** (`connects`), one hop, never derived from names — the
same discipline as `skill-file`'s cross-highlight. That's the whole point of a
live board over a screenshot: "what fires what?" answered in one sweep.

## Not modelled

No flow navigator and no node inspector — silo's studio wraps this board with
both, but they're app furniture, not chrome; compose them around it. No `+N more`
truncation (author controls node count per cell), no Given/When/Then panel, no
mermaid export, no drag/edit. The board renders exactly the nodes you pass.

## Fidelity

No product marks. The recognisable parts are the Event Modeling grammar itself —
the four lanes, the left-to-right timeline, the blue/amber/emerald/violet typed
cards, the guard and gap chips, the amber ledger band. It evokes the methodology,
not any one tool's rendering of it.

## Harvest notes

New — not from workshops-hub. Grounded in silo's studio Event Model board
(SB-11, `silo.workspace.views.studio-event-model`: the four lanes, command-centred
columns, `⊘ guard` chip, kind→colour map, amber ledger band) and two Event Model
artifacts (the Referral Staffing slice's gap-chips + schema lines; the
Documentation Landscape, which places the event model as the keystone contract).
Filed under `Knowledge & notes` as the machine-verified class of second-brain
surface. The demo is a generic Pilot → Deal slice — types only, no instance
names, thematically the pipeline `crm-record` stores rows of.
