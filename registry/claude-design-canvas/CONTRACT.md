# claude-design-canvas

Claude Design's editor: chat rail on the left, artboard canvas on the right.

**App evoked:** Claude Design · **Interactivity:** static · **Instances:** multi

Sibling of `claude-design` (the home screen you arrive from).

## Copy in

`registry/claude-design-canvas/chrome.tsx` — no shared dependency.

## The split is the point

A design tool where the conversation and the artwork sit side by side is the
thing worth showing. Either half alone is just a chat window or just a canvas —
neither says "I described this and it appeared."

If a slide only needs one half, you want a different component (`claude-desktop`
for the chat, or a plain artboard).

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `chatTitle` | `string` | — | Rail header. |
| `blocks` | `RailBlock[]` | `[]` | Rail content — see below. |
| `notice` | `ContextNotice` | — | `{ title, body?, actions? }` |
| `designSystem` | `string` | `"Design System"` | Composer selector. |
| `placeholder` | `string` | `"Describe what you want to create…"` | Composer. |
| `model` / `effort` | `string` | `"Opus 4.8"` / `"Medium"` | Composer pill. |
| `canvasTitle` | `string` | — | Canvas header. |
| `canvasMeta` | `string` | — | Sub-label, e.g. `"3 pages"`. |
| `zoom` | `string` | `"33%"` | Zoom chip. |
| `canvasActions` | `string[]` | Comment/Tweaks/Present/Edit | Header buttons. |
| `compactActions` | `boolean` | `true` | Icon-only header actions. |
| `children` | `ReactNode` | — | The artboards. |
| `railWidth` | `number` | `380` | Rail width in px. |
| `height` | `number` | `660` | Overall height in px. |

## The toolbar is compact by default

Four labelled actions plus a zoom chip, a Share button and an avatar overflows
the header at any realistic canvas width — the rail eats 380px before the canvas
gets any. So `compactActions` defaults to **true**: actions render icon-only with
their label as a `title` tooltip, and the zoom chip drops its magnifier icon and
tint to become plain text.

Set `compactActions={false}` only when the canvas is genuinely wide (roughly
900px+) and you want the labels legible in a screenshot.

## Rail blocks

| kind | Renders as |
| --- | --- |
| `text` | Serif body copy |
| `quote` | Monospace fenced snippet on a tinted card |
| `tool` | Collapsible activity row with a bolt icon and caret |
| `bullets` | Disc list; `**bold**` lead-in per item is parsed |
| `edited` | Thumbs up/down + "Edited <file>" footer line |

`tool` rows render **collapsed and inert** — the caret is decorative. That's
deliberate: on a slide you want the summary line ("Reading", "Designing,
Finishing up"), not the expanded internals.

## The context notice

`notice` renders the blue "Start a new chat to save N tokens of context" card.
It's an oddly specific thing to model, but it's a recognisable moment in real
usage and useful if the slide is about long-running design sessions. Omit it
otherwise.

## Artboards are yours

`children` renders on the canvas's warm-grey backing. Put real artboards there,
each with a small label above it (`06 — THE MORNING · 1920 × 1080`) — those
labels do a lot of the "this is a real design file" work.

**Keep the two halves agreeing.** The demo's rail is the Ignite 2026 talk being
built (source: `experiments/ignite-2026-talk`) and its artboards are slides from
that same deck. A canvas titled one thing showing artboards of another is the
single fastest way to make the mockup feel fake — it was wrong in the first
draft, showing brand banners under a deck title.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Everything | **Static.** No state, no handlers, no timers. |
| Tool rows, zoom, Present/Edit/Share | **Decorative.** |
| Canvas | Scrolls if artboards overflow. |

Screenshot-safe.

## Not modelled

No canvas panning or real zoom, no selection handles, no comment pins, no page
thumbnails rail, no streaming into the rail.

## Fidelity

No Anthropic branding. Canvas backing is a warm grey approximating the product's
canvas; the Share button is a plain dark pill.
