# google-docs

Google Docs: app bar, formatting toolbar, ruler, white page, presence chips.

**App evoked:** Google Docs · **Interactivity:** static · **Instances:** multi

## Copy in

1. `registry/_shared/googleAppBar.tsx`
2. `registry/google-docs/chrome.tsx`

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `title` | `string` | `"Untitled document"` | Document title. |
| `savedNote` | `string` | `"All changes saved in Drive"` | Dimmed text after the title actions. |
| `blocks` | `DocBlock[]` | — | `{ type, text?, suggested? }` |
| `presence` | `Collaborator[]` | `[]` | `{ initials, color? }` — overlapping chips. |
| `showMenus` / `showToolbar` / `showRuler` | `boolean` | `true` | Chrome rows. |
| `pageHeight` | `number` | — | Page viewport in px. Omit to size to content. |

`DocBlock.type`: `title` · `h1` · `h2` · `p` · `bullet` · `numbered` · `spacer`.

## Blocks, not markdown

Unlike `obsidian-note` — where the markdown *is* the artefact, so one string
drives both a source and a preview view — Docs is WYSIWYG. There is no source
view to keep in sync, so content is a block list. That also makes per-block
state (`suggested`) natural, which a markdown string can't express.

`suggested` renders the block in green with a dotted underline — the tracked
change / AI suggestion look, which is usually why Docs is on the slide.

## Presence chips

The cheapest signal that a document is collaborative. Two or three chips read as
"a team works in here" instantly; more than four just becomes noise at slide
distance. `initials` is one or two letters — no avatar images, so there is
nothing to ship with the deck and nothing to fail on conference wifi.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Everything | **Static.** No state, no handlers, no timers. |
| Toolbar / menus | **Decorative.** Nothing opens. |
| Page | Scrolls if `pageHeight` is set and content overflows. |

Screenshot-safe.

## Not modelled

No cursor carets with collaborator name flags, no comment thread margin, no
multi-page pagination, no outline sidebar. Chips convey collaboration; if you
need a live cursor, that's a different component.

## Fidelity

The app mark is a plain blue square with a `≡` glyph — not the Google Docs
logo. Menu ordering matches the real product because that's the recognition
cue; the toolbar icons are lucide equivalents.
