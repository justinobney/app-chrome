# terminal-command

Terminal that instructs: one command to run, with copy-to-clipboard and a status.

**App evoked:** Terminal · **Interactivity:** interactive · **Instances:** multi

> Sibling of `terminal-narrative`. Use this one when the viewer is meant to *do*
> something; use that one when you're showing them what happened.

## Copy in

1. `registry/_shared/accent.ts`
2. `registry/terminal-command/chrome.tsx`

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `title` | `string` | `"Terminal"` | Title-bar text. |
| `command` | `string` | — | The command line, and what Copy puts on the clipboard. |
| `output` | `string[]` | — | Lines printed beneath. |
| `status` | `"idle" \| "running" \| "success" \| "error"` | `"idle"` | Footer indicator; `idle` renders nothing. |
| `os` | `"mac" \| "windows" \| "linux"` | `"mac"` | Prompt glyph: `$` / `PS>` / `$`. |
| `showCopy` | `boolean` | `true` | Copy button. |
| `accent` | `ChromeAccent` | `"emerald"` | Terminal icon and prompt. |
| `showTrafficLights` | `boolean` | `true` | macOS window dots. |
| `minHeight` | `number` | `120` | Body min height in px. |
| `children` | `ReactNode` | — | Appended inside the terminal body. |

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Copy button | **Interactive.** Writes `command` to the clipboard, flips to a green "Copied" for 2s, then reverts. |
| Status footer | **Static.** Driven entirely by the `status` prop — nothing transitions on its own. The `running` spinner spins, but the state never advances. |
| Everything else | **Static.** |

**Clipboard caveat:** `navigator.clipboard` requires a secure context. Over plain
`http://` on a non-localhost host — a projector laptop serving to a room, say —
the write throws. The component swallows the error and leaves the button
unchanged rather than showing a false "Copied". The command stays readable on
screen either way.

## Harvest notes

Merged from two copies (`ai-assistant/setup`, `programming-llms/setup`) that
differed only in accent colour: green vs purple on the terminal icon and prompt.

`shellPrompts` and the `OS` type were imported from
`ai-assistant/data/setupCommands.ts`; both are now inlined so the component
copies in as a single file.

The original used the shadcn `<Button>` for Copy. Replaced with a plain
`<button>` so the copy-in has no shadcn component dependency — only `cn` and
`lucide-react`.
