# vision-detect

Object-detection viewer: an image with labelled bounding boxes and a list.

**App evoked:** a computer-vision detection UI · **Interactivity:** interactive · **Instances:** multi

## Copy in

`registry/vision-detect/chrome.tsx` — no shared dependency.

## The "AI sees" image

The canonical computer-vision visual, and the registry had none. The image goes
in as `children` — an `<img>`, a CSS scene, anything — so the component never
ships one. Boxes are **explicit data**: position, label, confidence, class
colour, never inferred from the pixels.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | The image layer, positioned behind the boxes. |
| `boxes` | `DetectionBox[]` | — | `{ label, confidence, x, y, w, h, color? }` |
| `model` | `string` | `"vision-model"` | Header. |
| `listLabel` | `string` | `"Detections"` | |
| `showList` | `boolean` | `true` | |
| `height` | `number` | `520` | |

`x/y/w/h` are **percentages of the image box** (0–100), so a box tracks the image
at any size. `color` (`emerald` · `blue` · `amber` · `rose` · `violet` · `cyan`)
is a class colour, and the box border, label chip, list dot and confidence bar
all read from one static map — never `border-${color}-400`, which the scanner
can't see.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Box hover | **Interactive.** Highlights its list row. |
| List row hover | **Interactive.** Highlights its box. |
| Everything else | **Static.** No timers. |

The bidirectional cross-highlight is the same idea as `skill-file`: it answers
"which detection is that box?" in one gesture. Nothing moves on its own, so it's
safe on a slide — but the payoff wants a mouse. For an untouched slide,
screenshot it with one box hovered.

## Always dark

Renders on a fixed dark surface in both themes — a detection viewer reads as a
tool, and the boxes need a dark backing to pop. No `accent`; class colours are
semantic (one per object class).

## Not modelled

No real inference, no image upload, no segmentation masks (that's a different
component), no keypoints/pose, no confidence-threshold slider, no class filter,
no video frames.

## Fidelity

No product marks. Detection UIs have no single canonical look, so this leans on
the universal grammar — coloured boxes with label+confidence chips and a
matching list — which reads instantly. The demo's scene is CSS, not a photo.

## Harvest notes

New — not harvested. First of the `Computer vision` group (with `doc-extract`
and `vision-playground`), the axis-2 vein the registry was missing entirely.
