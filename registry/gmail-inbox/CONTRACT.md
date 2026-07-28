# gmail-inbox

Gmail thread list.

**App evoked:** Gmail · **Interactivity:** interactive · **Instances:** multi

> **Not the same as `notification-inbox`.** That one is a notification *centre* —
> short typed alerts with coloured icon chips. This is the mail client: sender /
> subject / snippet on one line, unread rows in bold, category tabs. If the slide
> is about "too many things demanding attention", use `notification-inbox`. If
> it's about email specifically, use this.

## Copy in

`registry/gmail-inbox/chrome.tsx` — no shared dependency.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `threads` | `MailThread[]` | — | See below. |
| `tabs` | `string[]` | `["Primary","Promotions","Social"]` | `[]` hides the row. |
| `activeTab` | `string` | first tab | Controlled. |
| `onTabChange` | `(tab) => void` | — | Required for the tabs to switch. |
| `searchPlaceholder` | `string` | `"Search mail"` | Search-bar text. |
| `showToolbar` | `boolean` | `true` | Select-all / refresh / count row. |
| `selectedId` | `string \| null` | — | Blue wash on the matching row. |
| `onSelect` | `(thread) => void` | — | Makes rows clickable. |
| `maxHeight` | `number` | `380` | Scroll cap in px. |

`MailThread`: `{ id?, sender, subject, snippet?, date, unread?, starred?,
hasAttachment?, labels?, count? }`

`date` is free-form and rendered as-is — real Gmail shows a time for today and a
date for older mail, and you control that fiction.

`count` is the thread reply count shown after the sender (Gmail's `3` suffix);
omit or `1` hides it.

## Unread weighting is the whole visual

`unread` bolds the sender, subject, and date, and gives the row a lighter
background. Read rows sit on a slightly greyed background. That contrast *is*
how a Gmail screenshot reads — a list with no unread rows looks wrong, and a
list where everything is unread looks fake. Mix them.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Tab click | **Interactive only if `onTabChange` is passed.** The component holds no tab state — otherwise the tabs would appear to work while showing identical threads, which is worse than not moving. |
| Row click | **Interactive only if `onSelect` is passed.** |
| Row hover | Always on. |
| Checkboxes / star | **Decorative.** They render state from props but don't toggle. |
| Search bar | **Decorative.** No input element. |

**Tabs don't filter.** Switching tabs changes which tab is underlined; it does
not change `threads`. Filter in the parent if a slide needs that.

## Not modelled

No reading pane, no compose window, no left nav (Inbox/Starred/Sent counts), no
hover row actions. Wrap in `browser-window` if you need it to read as the full
web client.

## Fidelity

Generic inbox glyph in red, no Gmail logo, no Google Sans. Layout and the
sender/subject/snippet rhythm carry the recognition.
