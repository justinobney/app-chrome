# doc-extract

Document extraction: a scanned doc with highlighted regions → structured fields.

**App evoked:** OCR / document-AI extraction · **Interactivity:** interactive · **Instances:** multi

## Copy in

`registry/doc-extract/chrome.tsx` + `registry/_shared/accent.ts`

## The visual extraction pipeline

It's the same story as `ai-playground` (recap → structured fields), but for
pixels — and it **closes a pipeline the registry already has**: `phone-frame`
(snap a business card) → `doc-extract` → `crm-record`. Put those three in
sequence and it's a complete slide flow.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | The document image (an `<img>` or CSS render). |
| `regions` | `DocRegion[]` | `[]` | `{ id, x, y, w, h }` — highlight boxes. |
| `fields` | `ExtractField[]` | `[]` | `{ label, value, confidence?, region?, mono? }` |
| `docLabel` | `string` | `"document"` | Top-left filename. |
| `fieldsLabel` | `string` | `"Extracted fields"` | Right header. |
| `action` | `string \| null` | `"Create record"` | Button; `null` hides it. |
| `accent` | `ChromeAccent` | `"emerald"` | |
| `height` | `number` | `520` | |

`x/y/w/h` are **percentages of the document box**. A field's `region` is a
`DocRegion.id` — that string links the two sides, and hovering either lifts the
other. Values are read from the document but supplied as data; nothing is parsed
from the rendered card.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Field hover | **Interactive.** Lifts its region on the document. |
| Region hover | **Interactive.** Highlights its field. |
| Create-record action | **Decorative.** |
| Everything else | **Static.** No timers. |

The region↔field cross-highlight answers "where did this value come from?" in one
gesture — the `skill-file` pattern. Fields without a `region` still list, they
just don't light anything up.

## Not modelled

No real OCR, no image upload/rotate/deskew, no multi-page docs, no table
extraction, no editing a value, no confidence-threshold gating — the action is a
button, not a flow.

## Fidelity

No product marks. The recognisable parts are the highlighted regions over a
document and the confidence-tagged field list with a "create record" CTA. The
demo's card is CSS, and the contact details are invented (matching the
`crm-record` fixture so the pipeline lines up).

## Harvest notes

New — not harvested. `Computer vision` group, and the CV entry most tied to the
rest of the deck's pipeline.
