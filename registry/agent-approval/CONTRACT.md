# agent-approval

Agent CLI paused at a confirmation gate: narration, proposal stack, one live question.

**App evoked:** Claude Code · **Interactivity:** interactive · **Instances:** multi

## Copy in

`registry/agent-approval/chrome.tsx` + `registry/_shared/accent.ts`

## The gate is the component

`terminal-narrative` can print anything an agent says. What it cannot show is
the agent **stopping to ask** — and that pause is the entire argument in a slide
about agents touching real files. One card is live, the rest queue behind it,
and nothing happens until a human answers.

If your slide only needs the agent talking, use `terminal-narrative`. Reach for
this one when the point is the human in the loop.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `proposals` | `Proposal[]` | — | The stack. See below. |
| `title` | `string` | `"Claude Code"` | Title-bar text. |
| `glyph` | `string \| null` | `">_"` | Prompt mark before the title. |
| `lines` | `string[]` | `[]` | Narration above the stack. |
| `heading` | `string` | — | e.g. `"Found 3 learnings to confirm:"` |
| `interactive` | `boolean` | `true` | See below. |
| `confirmLabel` | `string` | `Yes, add to <subject>` | Derived from the live card. |
| `denyLabel` | `string \| null` | `"Skip"` | Ghost action; `null` hides it. |
| `doneLabel` | `string` | `N of M confirmed` | Footer once the stack is empty. |
| `accent` | `ChromeAccent` | `"orange"` | |
| `showTrafficLights` | `boolean` | `true` | |
| `minHeight` | `number` | `280` | Stops the frame jumping as cards resolve. |

`Proposal`: `{ subject, kind?, claim, state?, question?, statusLabel? }`.

`kind` (`person` · `org` · `project` · `none`) colours the subject line. It is a
**field, not an inference** — colouring by matching a name is the defect this
registry exists to stop.

## Two modes, and the difference matters

**`interactive` (default)** — the frame runs its own cursor. It starts at the
first card you marked `awaiting`, and confirming accepts that card and promotes
the next one. Per-card `state` below the cursor is ignored, because the cursor
is the source of truth. This is the mode you want on stage: press the button
live and the room watches the loop run.

**`interactive={false}`** — every card renders exactly the `state` you pass and
the buttons do nothing. Use it when you need a specific frozen frame for a
screenshot, or when a slide runner is driving state from outside.

The confirm button and the footer are **derived from the same computed states**,
so the button can never offer to confirm a card that already reads as accepted.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Confirm | **Interactive.** Accepts the live card, promotes the next, relabels itself. |
| Skip | **Interactive.** Marks rejected, promotes the next. |
| Traffic lights | **Decorative.** |
| Everything else | **Static.** No timers. |

Nothing moves on its own. The gate keeps its own answers, so **changing the
React `key` is how you reset it** — the demo wires that to a Reset knob.

## Card states

| State | Reads as |
| --- | --- |
| `awaiting` | Accent left border and wash, bright claim, the `? … [y/n]` line. |
| `queued` | Dim, grey left border. Visible but clearly not live. |
| `accepted` | Emerald left border, "added". |
| `rejected` | Dim at 50%, "skipped". |

Only the live card shows its `question`, because three simultaneous `[y/n]`
prompts read as a form rather than a gate.

## Not Claude-specific

`title`, `glyph` and `accent` make this Codex, Cursor, Aider or an internal
tool. It files under Anthropic because that is where a slide author looks for
it, not because it is welded to one product. There are no Anthropic marks.

## Not modelled

No scrollback, no streaming reveal (compose with `terminal-narrative` above it
if you need the agent to type first), no diff preview inside a card, no
keyboard `y`/`n` handling, no multi-select.

## Harvest notes

New — not harvested. The vision-site decks had agents narrating but never
pausing, which quietly made the agent look unsupervised.
