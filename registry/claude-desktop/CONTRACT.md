# claude-desktop

The Claude desktop app: sidebar, conversation, composer, and the Cowork panel.

**App evoked:** Claude (desktop) · **Interactivity:** static · **Instances:** multi

## Copy in

1. `registry/_shared/agentAppShell.tsx`
2. `registry/claude-desktop/chrome.tsx`

## Chat and Cowork are one component

They're the same window with one extra panel, so this is a mode, not a second
component. Pass `cowork` and you get the right rail; omit it and you don't. The
composer's Chat/Cowork segmented toggle follows `mode`.

Three states worth knowing:

| State | How |
| --- | --- |
| New chat | Omit `conversationTitle` and `turns` → greeting + composer |
| Conversation | Pass `turns` |
| Cowork | Pass `cowork` (and usually `mode="cowork"`) |

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `conversationTitle` | `string` | — | Title bar. Omit for the empty state. |
| `turns` | `ChatTurn[]` | `[]` | Empty renders the greeting. |
| `greeting` | `string` | `"Hey, early bird"` | Empty-state text. |
| `placeholder` | `string` | `"Write a message…"` | Composer text. |
| `mode` | `"chat" \| "cowork"` | `"chat"` | Which toggle segment reads active. |
| `showModeToggle` | `boolean` | `false` | The Chat/Cowork control. |
| `model` / `effort` | `string` | `"Opus 4.8"` / `"High"` | Composer model pill. |
| `cowork` | `CoworkPanel` | — | `{ progress?, outputs?, context? }` |
| `notice` | `string` | — | Banner above the composer. |
| `pinned` / `recents` | `string[]` | `[]` | Sidebar sections. |
| `user` | `{ name, plan?, initials? }` | — | Sidebar footer chip. |
| `footnote` | `string` | disclaimer | Under the composer. |

## Turn model

```ts
type ChatTurn =
  | { role: "user"; text: string; image?: boolean }
  | { role: "assistant"; blocks: AssistantBlock[] }
```

`AssistantBlock.kind` is where the fidelity lives:

| kind | Renders as |
| --- | --- |
| `thinking` | Dimmed one-line summary above a response |
| `text` | Serif body copy |
| `tool` | Dimmed activity line — "Ran 2 commands, read a file" |
| `artifact` | Bordered card with title, meta, and an action button |

**The dimmed `thinking` and `tool` lines are the tell.** A transcript of only
user bubbles and assistant paragraphs reads as any chat product. The interleaved
grey activity lines are what make it read as Claude doing work.

`image: true` on a user turn renders a small dark placeholder above the bubble —
no image to ship.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Everything | **Static.** No state, no handlers, no timers. |
| Sidebar / composer / toggles | **Decorative.** `active` states come from props. |

Screenshot-safe. To animate a response arriving, drive `turns` from the parent.

## Not modelled

No streaming text, no message hover actions, no sidebar resize, no Code tab
content (the segmented control renders with Home active and doesn't switch), no
artifact preview pane.

## Fidelity

No Anthropic wordmark. The `✳` in the greeting is a plain asterisk glyph, not
the Claude logo. Layout, the sidebar's nav ordering, and the serif body copy
carry the recognition. Model names are props — set them to whatever the slide
needs, and keep them plausible.
