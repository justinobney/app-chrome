# ai-playground

Model playground: system prompt, message turns, parameters rail, Run / Get code.

**App evoked:** Anthropic Console / OpenAI Playground · **Interactivity:** static · **Instances:** multi

## Copy in

`registry/ai-playground/chrome.tsx` + `registry/_shared/accent.ts`

## The canonical axis-2 surface

This is where an AI feature exists *before* it is in the product. You cannot
teach "building AI into software" without the primitive people start from, and
the registry had none of it. It pairs directly with `code-editor` — playground
→ shipped code — which is what the **Get code** button promises, and with
`assistant-widget` / `crm-record`, which are where the same feature lands.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `name` | `string` | `"Untitled"` | Preset name in the top bar. |
| `model` | `string` | `"claude-opus-4-8"` | Model chip. |
| `system` | `string` | `""` | System prompt; shows a placeholder when empty. |
| `turns` | `Turn[]` | `[]` | `{ role: "user" \| "assistant", text }` |
| `params` | `Param[]` | `[]` | `{ label, value?, display }` |
| `streaming` | `boolean` | `false` | Caret on the last assistant turn. |
| `running` | `boolean` | `false` | Run button reads "Running…" and dims. |
| `showGetCode` | `boolean` | `true` | |
| `accent` | `ChromeAccent` | `"orange"` | |
| `height` | `number` | `620` | |

`Param.value` (0–1) draws a slider-style fill; omit it for a plain value like
"1024" or "none". `display` is the text on the right, so temperature `0.2`
renders its own label rather than the component formatting it.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Everything | **Static.** No state, no handlers, no timers. |
| Run, Get code, Add message, model chip | **Decorative.** |
| `streaming` caret | **Animated** (pulse) — the only motion. |

It is a screenshot surface. Params are driven from props, so the demo's
Temperature knob recomputes the fill and the `0.2` label together — the bar and
the number can't disagree.

## Deliberately simplified

Left out: the tool-use / function editor, vision attachments, run history, the
token/cost meter, streaming token counts, and the code panel the "Get code"
button would open. Each is a real Console feature and none survives being shrunk
to slide size.

## Fidelity

No product marks. The model id uses the real `claude-opus-4-8` string because a
playground slide is often *about* the model; swap it for any id. The recognisable
shape is system-prompt-over-turns beside a parameters rail with Run — the shared
grammar of every console.

## Harvest notes

New — not harvested. Axis-2 (building AI into software) had almost no chrome;
this is the surface every such talk opens on.
