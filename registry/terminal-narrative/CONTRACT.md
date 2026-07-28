# terminal-narrative

Terminal that tells a story: a typed list of lines revealed on a timer.

**App evoked:** Terminal · **Interactivity:** animated · **Instances:** multi

> **Pick the right terminal.** This one *narrates* — it shows the audience what
> happened. `terminal-command` *instructs* — it shows them something to run, with
> a copy button. In workshops-hub these were four files all named
> `TerminalMockup.tsx`; they are genuinely two components.

## Copy in

1. `registry/_shared/accent.ts`
2. `registry/terminal-narrative/chrome.tsx`

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `title` | `string` | `"terminal"` | Title-bar text. |
| `lines` | `TerminalLine[]` | — | See line types below. |
| `animate` | `boolean` | `false` | Reveal one line at a time. |
| `animationDelay` | `number` | `100` | Ms between lines. |
| `accent` | `ChromeAccent` | `"emerald"` | Prompt `$`, progress bar, highlighted results. |
| `showTrafficLights` | `boolean` | `true` | macOS window dots. |
| `minHeight` | `number` | `200` | Body min height in px — stops slide reflow as lines land. |
| `replayKey` | `number` | `0` | Increment to replay from the top. |

## Line types

| `type` | Fields used | Renders as |
| --- | --- | --- |
| `command` | `text` | `$ text`, accent prompt |
| `output` | `text` | Indented grey |
| `result` | `label`, `value`, `highlight?` | Label left, bold value right; accent when `highlight` |
| `progress` | `percent` | 40-cell `█`/`░` bar plus `NN%` |
| `success` | `text` | Green `✓` |
| `error` | `text` | Red `✗` |
| `info` | `text` | Blue `→` |

`success` / `error` / `info` keep fixed semantic colours — they mean something.
Only the accent-coloured elements follow `accent`.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Line reveal | **Animated** when `animate`. A `setInterval` adds one line per `animationDelay` and clears itself at the end. |
| Cursor | **Animated.** A pulsing block shows while lines remain; disappears on completion. |
| `replayKey` | **Interactive.** Bump it to restart. The effect also re-runs if `lines.length`, `animate`, or `animationDelay` change. |
| Everything else | **Static.** Not clickable. The traffic lights are decorative. |

With `animate={false}` this is a fully static component and renders all lines
immediately — the right choice for a printed slide or a screenshot.

**SSR note:** with `animate` on, the server renders zero lines; the reveal is a
client effect. Expected, but don't screenshot it server-side.

## Harvest notes

Merged from two copies that had drifted:

| | programming-llms | ai-assisted-coding |
| --- | --- | --- |
| Progress brackets | `purple-400` | `emerald-400` |
| `info` line type | absent | present |
| Default title | `"dspy-eval"` | `"terminal"` |

Colour became `accent`; `info` was kept; the title was already a prop.

**Fixed:** the progress bar computed `filled = floor(percent / 2.5)` and
`empty = 40 - filled`, so at `percent: 100` it emitted 40 filled and 0 empty —
correct only by coincidence of the 2.5 constant. It is now derived from the bar
width directly, so changing `PROGRESS_WIDTH` stays consistent.
