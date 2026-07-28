# obsidian-note

Obsidian-style note pane with a Source / Preview toggle.

**App evoked:** Obsidian · **Interactivity:** interactive · **Instances:** multi

## Copy in

1. `registry/_shared/accent.ts`
2. `registry/obsidian-note/chrome.tsx`

Requires `cn` at `@/lib/utils`, `lucide-react`, and the shadcn standard tokens
(`card`, `muted`, `border`, `foreground`, `muted-foreground`).

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `filename` | `string` | — | Title-bar text. |
| `content` | `string` | — | Markdown. Drives **both** views. |
| `appLabel` | `string \| null` | `"Obsidian"` | Right-hand title-bar label. `null` hides it. |
| `defaultView` | `"preview" \| "source"` | `"preview"` | Uncontrolled starting view. |
| `view` | `"preview" \| "source"` | — | Controlled. Pass with `onViewChange`. |
| `onViewChange` | `(view) => void` | — | Fires on toggle click, controlled or not. |
| `showViewToggle` | `boolean` | `true` | Hide when the slide shouldn't be clickable. |
| `highlightRows` | `string[]` | `[]` | Table rows containing any substring get an accent wash. |
| `accent` | `ChromeAccent` | `"orange"` | Wikilinks, highlighted rows, active toggle. |
| `maxHeight` | `number \| string` | `400` | Number = px. Body scrolls past this. |
| `className` | `string` | — | Applied to the outer frame. |

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Source / Preview toggle | **Interactive.** Click to swap. Uncontrolled by default; pass `view` + `onViewChange` to drive it from a slide step. |
| Wikilinks | **Decorative.** Styled and hover-underlined, but not clickable — no navigation target exists. |
| Body scroll | **Interactive.** Native overflow past `maxHeight`. |
| Everything else | **Static.** No timers, no auto-animation. Safe to leave on screen indefinitely. |

Nothing moves on its own. This component never needs a replay key.

## Markdown subset

Headings `#`–`###`, GFM tables, `-` bullets (2-space indent nests one level),
`- [ ]` / `- [x]` tasks, `**bold**`, `` `code` ``, and `[[wikilinks]]`.

Bold and wikilinks compose: `**[[A. Rivera]]**` renders bold *and* accented.
Anything unrecognised falls through to a paragraph, so an unsupported construct
degrades to plain text rather than breaking the render.

Outgrown it? Swap the `Markdown` function for `marked` + `dangerouslySetInnerHTML`.
The public props do not change.

## Harvest notes

From `workshops-hub ai-assistant/components/theday/scenes/WhatIfScene.tsx`.

The original kept two independent representations: a `dailyNoteContent` string
for the Source tab, and ~60 lines of hand-written JSX for Preview. They were
manually kept in sync, which is a drift bug waiting to happen — editing the
markdown did not change what Preview showed. One `content` prop now drives both.

Content was also fully welded to the Acme/Sarah Chen scenario, including the
highlighted 2pm row, which is now `highlightRows`.

## Fidelity

Evokes Obsidian's note pane without reproducing its chrome — no logo, no ribbon,
no real tab bar. `appLabel` is a plain text string on purpose. Keep it that way
for public talks.
