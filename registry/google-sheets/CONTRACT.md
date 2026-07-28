# google-sheets

Google Sheets: app bar, formula bar, column/row headers, cell grid.

**App evoked:** Google Sheets · **Interactivity:** interactive · **Instances:** multi

## Copy in

1. `registry/_shared/googleAppBar.tsx`
2. `registry/google-sheets/chrome.tsx`

## Cells are addressed the way a spreadsheet is

`data` is a map of A1 reference → value:

```tsx
data={{ A1: "Meeting", B1: "Date", A2: "Partner Discussion" }}
```

Not a nested array. A spreadsheet fixture then *reads* like a spreadsheet, a
sparse sheet stays sparse, and adding a column doesn't require padding every
row. `columnLabel(i)` is exported if you need the A/B/…/AA sequence yourself.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `title` | `string` | `"Untitled spreadsheet"` | Document title. |
| `columns` | `number \| string[]` | `6` | Count (labelled A, B, C…) or explicit labels. |
| `rows` | `number` | `7` | Row count. |
| `data` | `Record<string, string>` | `{}` | Values by A1 reference. |
| `defaultSelected` | `string` | `"A1"` | Uncontrolled initial selection. |
| `selected` | `string` | — | Controlled selection. |
| `onSelect` | `(ref) => void` | — | Fires on cell click either way. |
| `headerRow` | `boolean` | `false` | Row 1 bold with a tinted background. |
| `showMenus` / `showToolbar` / `showFormulaBar` | `boolean` | `true` | Chrome rows. |
| `columnWidth` / `rowHeight` | `number` | `120` / `30` | Cell metrics in px. |

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Cell click | **Interactive.** Selects the cell: blue outline, fill handle, name box and formula bar update, and the cell's row/column headers tint. |
| Formula bar | **Reactive, not editable.** Shows `data[selected]`. There is no text input — nothing is typed on a slide. |
| Toolbar / menus | **Decorative.** No dropdowns open. |
| Everything else | **Static.** |

Selection works uncontrolled out of the box, so it demos live with no wiring.
Pass `selected` + `onSelect` to drive it from a slide step instead.

## Not modelled

No formulas (`=SUM(...)` renders as literal text), no multi-cell ranges, no
frozen panes, no column resizing, no sheet tabs along the bottom. If a slide
needs a formula *result*, put the result in `data` and the formula text in a
neighbouring cell.

## Fidelity

The app mark is a plain green square with a `▦` glyph — deliberately not the
Google Sheets logo. Menu and toolbar labels match the real product's ordering
because that's what makes it recognisable at a glance; the icons are lucide
equivalents, not Google's.
