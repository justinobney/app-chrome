# automation-flow

Automation flow: a vertical stack of steps — trigger, actions, an AI step.

**App evoked:** Zapier / Make / n8n · **Interactivity:** interactive · **Instances:** multi

## Copy in

`registry/automation-flow/chrome.tsx` + `registry/_shared/accent.ts` +
`registry/_shared/people.tsx`

## The bridge between both axes

A non-dev wiring AI into their ops is building software *with* AI; the node
grammar — `Trigger → Claude → Update record` — is how you *teach* putting a
model in the loop without writing code. It pairs with `skill-file`, which shows
the same wiring textually, and it visualises the "day-start automation" the CRM
and eink entries keep crediting.

The **AI step is a first-class kind**, drawn in the accent with a sparkle, so a
slide can point at exactly where the model sits.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `steps` | `FlowStep[]` | — | Top to bottom. |
| `name` | `string` | `"Untitled Zap"` | Top bar. |
| `enabled` | `boolean` | `true` | The on/off switch. |
| `showAdd` | `boolean` | `true` | The "+" affordances — i.e. edit mode. |
| `defaultExpanded` | `boolean` | `false` | Start every step open. |
| `accent` | `ChromeAccent` | `"orange"` | |
| `height` | `number` | — | Omit to size to content. |

`FlowStep`: `{ kind, app?, appColor?, Icon?, title, detail? }`. `kind`
(`trigger` · `action` · `ai` · `filter`) sets the label and fallback glyph;
`ai` also gets the accent treatment. `appColor` is a `PersonColor` read through
`_shared/people.tsx` — **a field, never derived from `app`**, so the glyph tint
is chosen, not guessed from the service name.

## `showAdd` is the mode switch

On, the flow shows the dashed "+" connectors and an "Add a step" footer — it
reads as the **builder**, mid-edit. Off, those vanish and a "N steps · runs on
every trigger" confirmation appears — it reads as a **saved, running**
automation. Same steps, two slides: "here's how you'd build it" and "here's it
working".

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Step card | **Interactive.** Click expands `detail`. |
| Enable switch, "+", "Add a step" | **Decorative.** |
| Everything else | **Static.** No timers. |

Expansion is per-step internal state; `defaultExpanded` sets the opening frame.
The enable toggle is a prop, not a click — a slide shows a state, it doesn't
flip the automation off mid-talk.

## Not modelled

No node-graph canvas (this is the linear step list, not the 2-D editor), no
branching/paths, no field-mapping editor, no test-run output, no run history, no
drag-reorder.

## Fidelity

No product marks. The recognisable parts are the vertical connected steps, the
trigger-at-top convention, per-app glyph tiles, and the enable switch — the
shared grammar of every automation builder.

## Harvest notes

New — not harvested. It supersedes the `connections-grid` idea from planning: a
flow teaches *where AI sits in a pipeline*, which a settings grid can't.
