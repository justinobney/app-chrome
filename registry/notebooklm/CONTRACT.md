# notebooklm

Grounded research: sources rail, cited chat, Studio audio overview.

**App evoked:** NotebookLM · **Interactivity:** static · **Instances:** multi

## Copy in

`registry/notebooklm/chrome.tsx` + `registry/_shared/accent.ts`

## Three panes, and the middle one is grounded

What makes it NotebookLM and not a chat window: answers **cite the sources by
number**, and the Studio turns the whole set into an audio overview. Files under
`Knowledge & notes` beside Obsidian and Notion, but it's a different class — a
*research* surface grounded in a fixed source set, not a place you write notes.

It's the bridge in the deck's audio arc: sources (transcripts, recaps) → grounded
answer → the audio overview that plays back in `media-player`.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `notebookTitle` | `string` | — | Centre header. |
| `sources` | `Source[]` | `[]` | `{ title, type?, selected? }` |
| `messages` | `NotebookMessage[]` | `[]` | `{ role, text, citations? }` |
| `audio` | `StudioAudio` | — | `{ title, meta?, state? }` |
| `placeholder` | `string` | `"Ask about your sources…"` | Composer. |
| `accent` | `ChromeAccent` | `"blue"` | |
| `height` | `number` | `640` | |

`Source.type` (`doc` · `audio` · `web`) picks the icon; `selected` includes it
in the grounding set and ticks its box. `NotebookMessage.citations` are **1-based
source indices** rendered as numbered chips — explicit data on the message, not
parsed from the text, so a slide states what a claim leans on.

`StudioAudio.state`: `ready` shows a Play button, `generating` shows a pulsing
"Generating conversation…" line — the recognisable "making the podcast" moment.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Everything | **Static.** No state, no handlers, no timers. |
| Source checkboxes, composer, Play, Studio buttons | **Decorative.** |
| `generating` pulse | **Animated** (a dot) — the only motion. |

Screenshot-safe. The grounded-source count in the header is derived from
`sources`, so it can't disagree with the ticked boxes.

## Not modelled

No source viewer/reader pane, no real citation hover-to-passage, no note
editor, no mind-map render (it's a button), no add-source flow, no multi-notebook
switcher.

## Fidelity

No product marks. The recognisable shape is the three-rail split with numbered
citation chips and an Audio Overview card — NotebookLM's signature — without its
logo or exact colours.

## Harvest notes

New — not harvested. Adds a *grounded research* class next to the *note-taking*
class the second-brain entries already cover.
