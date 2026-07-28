# code-editor

VS Code-shaped editor: traffic lights, tab strip, gutter, optional minimap.

**App evoked:** VS Code · **Interactivity:** static · **Instances:** multi

## Copy in

`registry/code-editor/chrome.tsx` — no shared dependency.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `title` | `string` | `"VS Code"` | Title-bar text. |
| `tabs` | `EditorTab[]` | `[]` | `{ name, active?, modified?, icon? }`. Empty array hides the strip. |
| `lines` | `EditorLine[]` | — | `{ content, number?, highlight?, added?, removed?, indent? }` |
| `showLineNumbers` | `boolean` | `true` | Gutter. |
| `showMinimap` | `boolean` | `false` | Right-hand minimap. |
| `showTabClose` | `boolean` | `false` | Per-tab `×`. Off by default — reads as clutter on a slide. |
| `language` | `"markdown" \| "none"` | `"markdown"` | Token colouring. |

`icon` is `file | markdown | typescript | json | python | clojure`, and only
changes the icon's colour — the glyph is always a generic file.

`line.number` defaults to 1-based position. Set it explicitly only when the
numbers mean something, e.g. a hunk starting at line 240.

`indent` is a level, not pixels — each step is 16px.

## Token colouring is a heuristic, not a highlighter

`language="markdown"` colours by line prefix: `#` → blue heading, `**` → amber,
`-` → grey, `//` or `;;` → grey italic. That's it. There is no tokenizer, so a
line of TypeScript renders in the base grey regardless of the tab's `icon`.

This is usually fine at slide distance. If you need real highlighting, pre-render
with Shiki and pass the markup — but then this component's `lines` model is the
wrong shape and you likely want a different chrome.

Set `language="none"` to disable the heuristic, which is what you want for any
non-markdown content.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Everything | **Static.** No state, no timers, no handlers. |
| Tabs | Decorative. `active` is a prop; clicking a tab does nothing. |
| Close buttons | Decorative even when `showTabClose` is on — they hover, but don't close. |

The most reliably screenshot-safe chrome in the registry.

## Harvest notes

From `workshops-hub ai-assisted-coding/components/theday/mockups/EditorMockup.tsx`,
which was already the best-shaped mockup in the tree.

**Fixed:** `bg-zinc-850` on the tab strip and minimap is not a Tailwind colour —
the zinc scale has no 850 — so those surfaces were silently unstyled and fell
through to transparent. Now `zinc-800`. The same dead class appeared in
`PRDiffMockup`.

**Loosened:** `line.number` was required on every line, so fixtures carried a
hand-maintained counter that drifted whenever a line was inserted. Now optional.
