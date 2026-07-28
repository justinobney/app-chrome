# elevenlabs

Text-to-speech studio: script, voice selector, settings, generated clips.

**App evoked:** ElevenLabs · **Interactivity:** static · **Instances:** multi

## Copy in

`registry/elevenlabs/chrome.tsx` — no shared dependency.

## The tool that made the audio

`audio-briefing` and `media-player` *play* the brief; this is where the voice is
**generated**. It's the axis-2 "we built the narration into the product"
surface, and the studio form specifically — `ai-playground` is the API-console
analog if a slide is about the code.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `text` | `string` | — | The script being voiced. |
| `name` | `string` | `"Untitled project"` | Top bar. |
| `voiceName` | `string` | `"Narrator"` | |
| `voiceTags` | `string[]` | `[]` | Descriptor pills, e.g. "Calm". |
| `model` | `string` | `"Multilingual v2"` | |
| `settings` | `VoiceSetting[]` | `[]` | `{ label, value }` (0–1). |
| `clips` | `GeneratedClip[]` | `[]` | `{ label, duration, seed? }` |
| `generating` | `boolean` | `false` | Generate button reads "Generating…". |
| `height` | `number` | `620` | |

The character count under the script is **derived from `text`** — it can't
disagree with what's shown.

## Theme-aware, no accent

Follows the gallery's light/dark toggle — a light studio in light mode, the dark
studio under `.dark` (surfaces are light-base + `dark:`). There is **no `accent`
prop** — the studio is monochrome with a single violet action, which is the
product's own restraint; a rainbow of accents would stop reading as ElevenLabs.

Clip waveforms come from a `mulberry32` PRNG keyed on each clip's `seed`, so two
clips look distinct but neither boils across renders — the waveform trap, again.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Everything | **Static.** No state, no handlers, no timers. |
| Generate, Play, Download, settings tracks | **Decorative.** |

Screenshot-safe. Settings render the `value` you pass, so the demo's Stability
knob moves the track and the % label together.

## Not modelled

No real audio, no voice library grid, no cloning flow, no pronunciation
dictionary, no per-word timing, no history panel beyond the clips you pass.

## Fidelity

No product marks. The recognisable parts are the big script box, the voice card
with descriptor pills, the stability/similarity sliders, and violet as the one
action colour — ElevenLabs' shape without its logo.

## Harvest notes

New — not harvested. First entry in the `Generative AI` group, which the batch
adds alongside `heygen` and `voice-orb`.
