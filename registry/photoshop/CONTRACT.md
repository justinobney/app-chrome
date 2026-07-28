# photoshop

Simplified Photoshop: menu bar, options bar, tool rail, rulers, canvas, Layers panel.

**App evoked:** Adobe Photoshop · **Interactivity:** interactive · **Instances:** multi

## Copy in

`registry/photoshop/chrome.tsx` — no shared dependency.

## What "simplified" means here

The tool rail is **representative, not complete** — 16 glyphs standing in for
Photoshop's ~30 tools, and they aren't individually meaningful. The fidelity
budget went to the **Layers panel** instead: nested groups, eye toggles, type/
image/background thumbnails, blend mode and opacity row.

That's the right trade because the layers panel is what makes a screenshot read
as Photoshop. Nobody in an audience counts the tools; everybody recognises a
stack of nested layer groups.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `documentName` | `string` | — | Document tab label. |
| `layers` | `PsLayer[]` | — | `{ name, kind?, depth?, visible?, expanded?, selected? }` |
| `zoom` | `string` | `"100%"` | Status bar. |
| `dimensions` | `string` | — | Status bar, e.g. `"3300 × 2550"`. |
| `blendMode` | `string` | `"Pass Through"` | Layers panel. |
| `opacity` / `fill` | `string` | `"100%"` | Layers panel. |
| `showToolRail` / `showRulers` / `showLayersPanel` / `showMenuBar` / `showOptionsBar` | `boolean` | `true` | Chrome regions. |
| `canvasHeight` | `number` | `460` | Canvas viewport in px. |
| `children` | `ReactNode` | — | The artboard, on a white sheet. |

`PsLayer.kind`: `group` (folder icon + caret) · `text` (white "T" chip) ·
`image` · `shape` · `background` (plain white chip). `depth` indents 12px per
level.

## The artboard is yours

`children` renders on a white sheet centred in the dark canvas. Put anything
there — a label sheet, a poster, an image. The chrome doesn't care, which is the
point: this is a frame for showing *your* artwork as "a thing being worked on"
rather than a finished export.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Eye toggles | **Interactive.** Click to hide/show a layer; the name dims when hidden. State is internal — initialised from each layer's `visible` and then owned by the component. |
| Group carets | **Decorative.** `expanded` sets the caret direction, but nothing collapses. Model collapsed groups by omitting their children from `layers`. |
| Tool rail / menus / options bar | **Decorative.** |
| Canvas | Scrolls if the artboard overflows. |
| Everything else | **Static.** No timers. |

Only the eye toggles are live, because that's the one Photoshop gesture that
reads instantly from the back of a room — click, a layer disappears. Everything
else would be noise.

Since eye state is internal, **remount (change the `key`) to reset it** after
demoing.

## Not modelled

No layer-effect (`fx`) rows, no masks, no adjustment layers, no History panel
(the real UI has one above Layers), no Channels/Paths content — those tabs
render but are inert. No tool-specific options: the options bar always shows the
Move tool's.

## Fidelity

No Adobe branding, no Photoshop logo, no "Ps" mark. Dark grey UI, the menu
ordering, and the layers stack carry the recognition. Tool glyphs are lucide
approximations, not Adobe's.

Always dark in both light and dark theme — Photoshop's light UI is rare enough
that a light version would read as a different app.
