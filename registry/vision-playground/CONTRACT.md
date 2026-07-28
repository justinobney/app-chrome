# vision-playground

Vision console: an image + prompt, structured output, params, Run / Get code.

**App evoked:** a vision model playground · **Interactivity:** static · **Instances:** multi

## Copy in

`registry/vision-playground/chrome.tsx` + `registry/_shared/accent.ts`

## `ai-playground` for pixels

Where `ai-playground` sends messages, this sends an **image and a question** and
gets structured output back. It's the axis-2 console for vision, and it renders
light like `ai-playground` on purpose — the two read as the same tool for two
modalities. `vision-detect` is the visual *result*; this is the *console* you'd
build it in.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `image` | `ReactNode` | — | The image under analysis. |
| `prompt` | `string` | `""` | The instruction. |
| `output` | `ReactNode` | — | Result — JSON string, prose, or a nested component. |
| `outputLabel` | `string` | `"Output"` | e.g. "Output · JSON". |
| `model` | `string` | `"claude-opus-4-8 · vision"` | |
| `name` | `string` | `"Untitled"` | Top bar. |
| `params` | `VisionParam[]` | `[]` | `{ label, display }` |
| `running` | `boolean` | `false` | Run reads "Running…". |
| `showGetCode` | `boolean` | `true` | |
| `accent` | `ChromeAccent` | `"orange"` | |
| `height` | `number` | `620` | |

`output` is a **node**, so you can drop in a `<pre>` of JSON (the common case) or
nest `vision-detect` to show boxes instead of text — the console framing with a
visual result.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Everything | **Static.** No state, no handlers, no timers. |
| Run, Get code, model chip | **Decorative.** |

Screenshot surface — same posture as `ai-playground`.

## Not modelled

No real inference, no image upload, no drawing tools on the image, no
multi-image input, no run history, no token/cost meter, no streaming.

## Fidelity

No product marks. The recognisable shape is image-plus-prompt on the left,
structured output and params on the right, with Run / Get code — the vision twin
of the text console.

## Harvest notes

New — not harvested. Completes the `Computer vision` trio: `vision-detect` (the
result), `doc-extract` (the pipeline), `vision-playground` (the console).
