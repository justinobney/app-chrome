# obsidian-workspace

Obsidian window: one vault header, a file rail, a note pane beside it.

**App evoked:** Obsidian · **Interactivity:** interactive · **Instances:** multi

## Copy in

`registry/obsidian-workspace/chrome.tsx` — plus whatever you put in the slots.
For the demo's arrangement that is `obsidian-vault-tree`, `obsidian-note` and
`registry/_shared/accent.ts`.

## A shell, not a third copy

The rail is `obsidian-vault-tree` with `title={null} frame={false}`. The pane is
`obsidian-note` with `frame={false}`. Both keep everything they already do —
the tree's staged reveal and selection, the note's Source/Preview toggle and
markdown parser.

That parser has its own test file (`scripts/markdown-check.tsx`, which has
already caught one real bug). Reimplementing it inside a workspace component
would have been the fastest way to earn a second, worse one.

Same move as `browser-window`: the frame knows nothing about its contents, so a
slide can drop a graph view, a search panel or a plain `<div>` into either slot.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `title` | `string \| null` | `"Vault"` | `null` gives a headerless frame. |
| `headerSlot` | `ReactNode` | — | Right side of the header. |
| `sidebar` | `ReactNode` | — | The rail. Omit for a single-pane window. |
| `sidebarWidth` | `number` | `220` | Rail width in px. |
| `children` | `ReactNode` | — | The pane. |
| `height` | `number` | — | Fixed px. **Omit and the window sizes to content.** |
| `accent` | `ChromeAccent` | `"orange"` | Header folder icon. |

With `height` set, both slots scroll independently and the frame holds its size
as the tree grows — which is what you want when a slide reveals files one at a
time. Without it, the window grows instead, and a slide reflows underneath it.

## The two panes need `frame={false}`

Both child components render their own border and rounding by default, because
both are also standalone entries. Nesting them without `frame={false}` gives you
a card inside a card inside a card — visible as a doubled border line.

`obsidian-vault-tree` additionally takes `title={null}` to drop its own "Vault"
header, since the workspace already supplies one. Those two props exist for
this component and are documented in both contracts.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Frame itself | **Static.** It is a layout shell — no state, no timers. |
| Rail and pane | **Whatever you put in them.** |

The demo wires the tree's `onSelect` to the note's `filename`/`content`, so
clicking a file switches the pane. That state lives in the *demo*, not the
shell — the shell should not know that its two slots are related, or it stops
being reusable for the panel pairings it does not know about.

## Fidelity

No product marks. Obsidian's actual UI is denser and darker than this by
default; what makes it read as Obsidian on a slide is the folder rail with
`.md` filenames next to a markdown pane, which is what this keeps.

## Harvest notes

New — the composition `obsidian-vault-tree` already promised. Its head comment
said "Pairs with `obsidian-note`: tree on the left, note on the right", and
until now every deck had to build that pairing by hand.
