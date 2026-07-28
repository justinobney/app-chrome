# pr-diff

GitHub pull-request view: header, stats, changed files, optional inline diff.

**App evoked:** GitHub · **Interactivity:** static · **Instances:** multi

## Copy in

`registry/pr-diff/chrome.tsx` — no shared dependency.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `title` | `string` | — | PR title. |
| `branch` | `string` | — | Source branch. |
| `baseBranch` | `string` | `"main"` | Target branch. |
| `files` | `DiffFile[]` | — | `{ path, additions, deletions, lines? }` |
| `status` | `"open" \| "merged" \| "draft"` | `"open"` | Icon, colour, and the Merged pill. |
| `stats` | `{ filesChanged, additions, deletions }` | derived from `files` | Override only if you must. |
| `showFullDiff` | `boolean` | `false` | Expands per-file `lines`. |
| `checks` | `string \| null` | `"All checks have passed"` | Footer text. `null` hides the footer. |

`DiffLine`: `{ type, content, oldNumber?, newNumber? }` where `type` is
`context | added | removed | info`. `info` is the `@@ … @@` hunk header.

Line numbers are yours to supply — the component does not compute them, because
a realistic hunk skips numbers and the correct values depend on the fiction.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Everything | **Static.** No state, no handlers, no timers. |
| `showFullDiff` | A prop, not a toggle — expanded or not at render time. Drive it from a slide step for a reveal. |

## Stats are derived

`stats` defaults to totals summed from `files`, so the header can't disagree with
the list below it. The original took `stats` as a required hand-written prop,
which is a footgun on a slide nobody proofreads: add a file, forget the count.

Pass `stats` explicitly only when you're deliberately showing a truncated file
list ("3 of 47 files") — and then the numbers are your responsibility.

## Harvest notes

From `workshops-hub ai-assisted-coding/components/theday/mockups/PRDiffMockup.tsx`.

**Fixed:**
- `bg-zinc-850` on the stats bar is not a Tailwind colour — that row was
  unstyled. Now `zinc-800`. (Same dead class as `code-editor`.)
- The checks footer hard-coded `"• 24 tests, 0 failures"` in the markup, so every
  PR in every deck claimed exactly 24 tests. Now the `checks` prop.
- `stats` is derived, per above.

**Kept:** the merged-state footer only renders when `status === "merged"`, which
matches how GitHub behaves and reads correctly on a slide.
