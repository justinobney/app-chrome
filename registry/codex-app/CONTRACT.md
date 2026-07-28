# codex-app

The Codex desktop app: project-tree sidebar, suggestion-card empty state, composer.

**App evoked:** Codex (OpenAI) · **Interactivity:** static · **Instances:** multi

## Copy in

1. `registry/_shared/agentAppShell.tsx`
2. `registry/codex-app/chrome.tsx`

Shares its skeleton with `claude-desktop` — the two are structurally the same
window with different identity. If you're showing both on one slide to compare
them, that shared layout is a feature: the differences that remain are the real
ones.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `appName` | `string` | `"Codex"` | Sidebar app switcher. |
| `heading` | `string` | `"What should we work on?"` | Empty-state title. |
| `suggestions` | `CodexSuggestion[]` | four defaults | `{ label, Icon?, tint? }` |
| `pinned` | `string[]` | `[]` | Sidebar Pinned section. |
| `projects` | `CodexProject[]` | `[]` | `{ name, chats?, showMore?, emptyNote?, active? }` |
| `workingDir` | `string` | — | Path chip above the composer. |
| `placeholder` | `string` | `"Do anything"` | Composer text. |
| `accessLabel` | `string` | `"Full access"` | Access pill. `""` hides it. |
| `model` / `effort` | `string` | `"5.6 Sol"` / `"High"` | Composer model pill. |
| `user` | `{ name, initials? }` | — | Sidebar footer. |
| `children` | `ReactNode` | — | Replaces the empty state. |

## The composer carries the identity

Two details do most of the work:

- **The working-directory chip.** Codex is scoped to a folder, and showing the
  path is what separates it from a generic chat box.
- **The access warning.** The amber triangle and "Full access" is a real,
  recognisable affordance — an agent with permission to act.

Drop both and it stops reading as Codex.

## Project tree

`projects` flattens into the sidebar: the folder row, then its `chats` at depth
1, then `emptyNote` ("No chats") or `showMore` ("Show more") if set. Both render
dimmed. `active: true` highlights the folder row.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Everything | **Static.** No state, no handlers, no timers. |
| Suggestion cards | Hover wash only; clicking does nothing. |
| Sidebar | **Decorative.** `active` comes from props. |

Pass `children` to replace the empty state with a conversation, a diff, or
anything else — the shell doesn't care.

## Not modelled

No PR view, no Sites/Plugins content, no streaming, no diff panel, no per-chat
timestamps.

## Fidelity

No OpenAI mark. The centred glyph is a `>_` in a rounded square — generic
terminal iconography, not Codex's logo. Model naming is a prop.
