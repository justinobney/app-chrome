# eval-runner

Eval runner: a pass/fail table for model outputs, with a derived summary.

**App evoked:** an LLM eval / test harness · **Interactivity:** interactive · **Instances:** multi

## Copy in

`registry/eval-runner/chrome.tsx` + `registry/_shared/accent.ts`

## The discipline nobody slides

Teaching people to build AI into software *responsibly* means evals, and no
stock mockup shows one. This is the grown-up axis-2 surface — the one that
separates a demo from a product. It pairs with `ai-playground` (the feature) and
`pr-diff` / `terminal-command` (the CI aesthetic).

## A table, not a dashboard

The registry's `outOfScope` rules out charts, and this stays inside that line on
purpose: the pass rate is **a number and one thin proportion bar**, never a
graph. If a future eval component wants trends over time, that is a chart and a
separate scope conversation — not a prop here.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `cases` | `EvalCase[]` | — | The rows. |
| `suite` | `string` | `"Eval suite"` | Header. |
| `model` | `string` | `"claude-opus-4-8"` | Sub-label. |
| `duration` | `string` | — | Wall-clock, e.g. "3.2s". |
| `showRun` | `boolean` | `true` | |
| `accent` | `ChromeAccent` | `"blue"` | |
| `height` | `number` | — | Omit to size to content. |

`EvalCase`: `{ name, input?, expected?, got?, status, score?, note? }`. `status`
is `pass` · `fail` · `partial` · `running`, and drives the row icon, the pill,
and the colour band. `score` (0–1) shows a graded figure; a row with any of
`input`/`expected`/`got`/`note` becomes expandable.

## The summary is derived

Passed, failed, partial, and the percentage are computed **from `cases`** — the
same discipline as `pr-diff`'s stats. You cannot pass a header that disagrees
with the rows, and the tri-colour bar is those same three counts as widths. Add
a failing case and the header, the bar and the percentage all move together.

`pass`/`fail`/`partial` use fixed **semantic** colours (green/red/amber), not the
accent — a red fail must read as a fail regardless of the suite's accent. Accent
is only the Run button, the flask, and the non-100% percentage.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Case row | **Interactive** when it has detail. Expands input / expected / got / note. |
| Run button | **Decorative.** |
| Everything else | **Static.** No timers. |

One row is open at a time; opening another closes the first. Rows with no detail
don't respond and show no caret.

## Not modelled

No trend chart, no per-case latency/cost, no diff-highlighting inside got vs
expected, no re-run of a single case, no dataset picker, no live progress bar
(pass a `running` status for a frozen mid-run frame instead).

## Fidelity

No product marks. Eval harnesses don't have one canonical UI, so this leans on
the universal test-runner grammar — pass/fail rows, a summary line, expandable
detail — which reads instantly without imitating a specific tool.

## Harvest notes

New — not harvested. The most "teaching people to build AI into software" entry
in the set, and the one most likely to change how a viewer works.
