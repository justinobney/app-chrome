# notion-workspace

Notion workspace: nested page sidebar beside a block-editor canvas.

**App evoked:** Notion · **Interactivity:** interactive · **Instances:** multi

## Copy in

`registry/notion-workspace/chrome.tsx` + `registry/_shared/accent.ts` +
`registry/_shared/people.tsx`

## The sibling of `obsidian-workspace`, and the differences are the point

Both are second-brain chrome. They argue for different models, and a slide
picking one over the other is making a claim:

| | Obsidian | Notion |
| --- | --- | --- |
| Unit | a file (`.md`) | a page (blocks) |
| Identity | filename | emoji + title |
| Structure | folders on disk | pages nested in pages |
| Metadata | frontmatter you read | properties you fill in |
| Data | a markdown table | an inline database |
| Feels like | text you own | software you configure |

So the Notion-specific parts are carried deliberately: **emoji page icons**
everywhere, a **properties block** under the title, **tinted callouts**,
**toggles**, an **inline database** with pill values, a breadcrumb instead of a
filename, and the `Type / for commands` hint. Strip those and you have a
two-pane document app that could be anything.

Reach for Obsidian when the slide is about **files you own**; reach for this
when it is about **a system the team works inside**.

## One entry, not three

The Obsidian family is a shell plus two pre-existing harvested components with
their own behaviour, so splitting was free. Nothing here pre-existed, and a
Notion sidebar is not useful on its own — it has no meaning without a page next
to it. `showSidebar={false}` gives you just the page, which is the only split
worth having.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `title` | `string` | — | Page title. |
| `icon` | `string` | — | Page emoji, above the title. |
| `cover` | `"sand" \| "dusk" \| "moss" \| "slate"` | — | Gradient band; no image to ship. |
| `properties` | `PageProperty[]` | `[]` | `{ label, text?, tags?, person? }` |
| `blocks` | `Block[]` | `[]` | See the block table. |
| `showSlashHint` | `boolean` | `true` | The empty-line affordance. |
| `workspace` / `workspaceIcon` | `string` | `"Workspace"` / `"◼︎"` | Sidebar switcher. |
| `sections` | `SidebarSection[]` | `[]` | `{ label?, pages }` |
| `selectedPage` | `string` | — | Matched against `page.name`. |
| `onSelectPage` | `(page) => void` | — | Omit and rows are inert. |
| `breadcrumb` | `string[]` | `[]` | Last item is the current page. |
| `editedNote` | `string` | — | e.g. `"Edited 4m ago"`. |
| `interactive` | `boolean` | `true` | Todos and toggles respond. |
| `showSidebar` / `sidebarWidth` | `boolean` / `number` | `true` / `240` | |
| `accent` | `ChromeAccent` | `"blue"` | **Links and Share only** — see below. |
| `height` | `number` | `620` | |

`SidebarPage.expanded` is a **tri-state**: `true` draws an open triangle,
`false` a closed one, and omitting it draws none. That is how Notion tells a
parent page from a leaf, and it is the cheapest signal that the tree nests.

## Blocks

| kind | Renders as |
| --- | --- |
| `text` | Paragraph |
| `h1` `h2` `h3` | Headings |
| `bullet` / `numbered` | Lists (`number` overrides the marker) |
| `todo` | Checkbox; strikes through when done |
| `toggle` | Disclosure triangle; `body` appears on click |
| `callout` | Tinted box with an emoji, coloured by `color` |
| `quote` | Left-rule quote |
| `divider` | Rule |
| `pageLink` | Emoji + underlined child-page reference |
| `database` | Inline table view — see `db` |

`DatabaseView` is `{ name?, columns, rows, showNewRow? }` where each row is a
`TableCell[]`: `{ text?, icon?, tags?, muted? }`. The first column is
double-width, because that is where the title lives in every Notion table.

## Accent is used sparingly on purpose

Most chrome here paints its accent everywhere. Notion is a **neutral** product —
selection is a grey wash, not a colour — so `accent` only touches page links and
the Share label. Tag and callout colour comes from the Notion palette
(`gray brown orange yellow green blue purple pink red`) instead, which is what a
viewer actually recognises. Accenting the sidebar selection would make it stop
reading as Notion.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Todo checkbox | **Interactive.** Click toggles; state is per block index. |
| Toggle block | **Interactive.** Click reveals `body`. |
| Sidebar rows | **Interactive only if `onSelectPage` is passed.** Inert otherwise. |
| Share, comments, star, breadcrumb, `+ New` | **Decorative.** |
| Everything else | **Static.** No timers. |

Nothing moves on its own. `interactive={false}` freezes todos and toggles to the
`done` values you pass — use it for a screenshot you cannot rehearse.

Todo state is keyed by **block index**, so `done: true` starts a box checked and
the component still owns it afterwards. Changing the React `key` resets.

The demo does not wire `onSelectPage`, because switching pages means switching
the whole page body — see `obsidian-workspace/demo.tsx` for that pattern worked
through end to end.

## Not modelled

No slash menu, no drag handles or block hover controls, no real cover image
upload, no database view switching (board/calendar/timeline), no comments
thread, no nested block children beyond `toggle`'s single body, no rich-text
marks inside a block.

## Fidelity

No product marks. What reads as Notion is the *arrangement* — emoji, properties,
neutral sidebar, inline table — not a logo. The cover is a gradient rather than
a stock photo, which keeps the component self-contained.

## Harvest notes

New — not harvested. The registry had one second-brain model (Obsidian) and was
quietly presenting it as the only one.
