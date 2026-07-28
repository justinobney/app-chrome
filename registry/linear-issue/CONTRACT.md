# linear-issue

Linear issue view: identifier, title, property rail, description, sub-issues.

**App evoked:** Linear · **Interactivity:** static · **Instances:** multi

## Copy in

`registry/linear-issue/chrome.tsx` — no shared dependency.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `identifier` | `string` | — | e.g. `"ENG-124"`. The prefix becomes the breadcrumb team. |
| `title` | `string` | — | Issue title. |
| `status` | `IssueStatus` | — | `backlog \| todo \| in-progress \| done \| canceled` |
| `priority` | `IssuePriority` | `"none"` | `none \| low \| medium \| high \| urgent` |
| `assignee` | `string` | — | Display name; first letter becomes the avatar. |
| `labels` | `IssueLabel[]` | `[]` | `{ name, color? }` |
| `description` | `string[]` | `[]` | Paragraphs. `""` renders as spacing. |
| `subIssues` | `SubIssue[]` | `[]` | `{ identifier, title, status }` |
| `project` | `string` | — | Property rail entry. |

## Status and priority are unions, not strings

Their icon and colour *are* the information. A "Done" issue that renders as a
grey circle reads as wrong to anyone who uses Linear daily, and one wrong detail
undermines the whole mockup. So the mapping lives in the component:

| Status | Icon | Colour |
| --- | --- | --- |
| `backlog` | dashed circle | muted |
| `todo` | empty circle | muted |
| `in-progress` | half-filled circle | amber |
| `done` | check circle | indigo |
| `canceled` | circle | muted, dimmed |

## Sub-issue progress is derived

The `N/M` count and the progress bar are computed from
`subIssues.filter(s => s.status === "done")`. There is no prop to override them,
so the bar cannot disagree with the list beneath it.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Everything | **Static.** No state, no handlers, no timers. |
| Progress bar | CSS width transition if `subIssues` changes; otherwise inert. |

Screenshot-safe. If a slide needs the issue to *change* status, re-render with a
different `status` prop — the icon and colour follow.

## Not modelled

No comment thread, no activity feed, no keyboard command menu, no left sidebar.
The property rail collapses below the description on narrow viewports.

## Fidelity

The breadcrumb mark is a plain indigo square with an `L` — not the Linear logo.
Indigo is used because Linear's identity is unmistakably indigo/violet and a
neutral palette would lose the recognition entirely; the shape is generic.
