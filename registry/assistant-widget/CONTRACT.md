# assistant-widget

In-product AI assistant: launcher bubble + expanded chat panel.

**App evoked:** an "Ask AI" feature inside a SaaS product · **Interactivity:** interactive · **Instances:** multi

## Copy in

`registry/assistant-widget/chrome.tsx` + `registry/_shared/accent.ts`

## AI built *into* software

This is the axis-2 counterpart to everything else here. `claude-desktop` is a
standalone AI *product*; this is AI as a *feature* inside someone else's product
— the thing a student building AI into their app actually ships, drawn as the
end user meets it.

Put it over a faint app backdrop (or inside `browser-window`) and it reads as
"the assistant we added", which is the whole point. Without a backdrop it is
just a chat panel.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `title` / `subtitle` | `string` | `"Assistant"` / — | Panel header. |
| `messages` | `WidgetMessage[]` | `[]` | `{ role, text, sources?, action? }` |
| `suggestions` | `string[]` | `[]` | Prompt chips above the composer. |
| `placeholder` | `string` | `"Ask anything…"` | Composer. |
| `disclaimer` | `string` | `"AI can make mistakes…"` | Footnote. |
| `streaming` | `boolean` | `false` | Caret on the last assistant message. |
| `defaultOpen` | `boolean` | `true` | Closed shows only the launcher. |
| `backdrop` | `ReactNode` | — | The product behind the widget. |
| `side` | `"right" \| "left"` | `"right"` | Corner anchor. |
| `accent` | `ChromeAccent` | `"purple"` | |
| `height` | `number` | `520` | Panel height; the stage adds room for the launcher. |

`WidgetMessage.sources` renders citation chips; `action` renders one inline
button (e.g. "Review draft"). Both are the small signals that this assistant is
wired to real data and can *do* something, not just chat — which is the axis-2
lesson.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Launcher bubble | **Interactive.** Toggles the panel; swaps sparkle ↔ ✕. |
| Header chevron | **Interactive.** Collapses the panel. |
| Suggestions, composer, action, sources | **Decorative.** |

The open/closed state is internal, so a slide can present either the resting
state (just a bubble in the corner) or the conversation. `defaultOpen` sets the
starting point; changing the React `key` resets.

`streaming` is the one motion affordance — a caret on the last assistant reply.
Leave it off for a slide you can't rehearse; a blinking caret through a whole
talk is a distraction.

## Not modelled

No real send, no message history scrollback beyond what you pass, no file
upload, no voice, no feedback thumbs, no multi-conversation list, no resize.

## Fidelity

No product marks. The recognisable shape is the corner bubble, the rounded panel
with a gradient-free accent header, suggestion chips, and the disclaimer line —
the shared grammar of every in-app assistant, not any one vendor's.

## Harvest notes

New — not harvested. The registry had AI *products* (`claude-desktop`,
`codex-app`) but nothing showing AI as a *feature* inside a normal app, which is
half of what the deck teaches.
