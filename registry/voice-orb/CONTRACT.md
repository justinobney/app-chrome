# voice-orb

Realtime voice assistant: a glowing orb, a state, a live transcript.

**App evoked:** voice-mode AI (ChatGPT/Gemini voice) · **Interactivity:** static · **Instances:** multi

## Copy in

`registry/voice-orb/chrome.tsx` — no shared dependency.

## The "just talk to it" moment

The voice-mode surface nothing here captured. It closes the audio thread —
`recorder-device` captures, `elevenlabs` is the voice, `voice-orb` is the live
conversation. `state` drives the whole thing at once: the orb colour, the
caption, and whether the level ring reads as listening or speaking.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `state` | `OrbState` | `"listening"` | `idle` · `listening` · `thinking` · `speaking` |
| `transcript` | `string` | — | The live partial line. |
| `caption` | `string` | — | Overrides the state's default label. |
| `pulse` | `boolean` | `false` | Opt-in breathing animation. |
| `size` | `number` | `180` | Orb diameter in px. |
| `height` | `number` | `420` | |

`state` sets four things together — glow gradient, core gradient, ring colour,
and label — so you never colour-match by hand, and `idle`/`thinking` flatten the
level ring because a silent orb shouldn't look like it's hearing you.

## Always dark, no accent, no default motion

Voice UIs are dark; this renders dark in both themes. State colour is
**semantic** (sky = listening, violet = thinking, emerald = speaking), so there's
no `accent` prop.

The level ring is **seeded** (`mulberry32`), not `Math.random()` in the render —
the boiling-waveform trap. And there is **no animation by default**: a pulsing
orb through a whole talk pulls every eye off the speaker. `pulse` opts into a
gentle breathe when you want it and can rehearse around it.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Everything | **Static.** State is a prop. |
| `pulse` glow | **Animated** when enabled — the only motion. |
| Mic / end buttons | **Decorative.** |

Screenshot-safe. Drive `state` from a slide runner for a scripted "listening →
thinking → speaking" sequence.

## Not modelled

No real audio or mic level, no waveform history, no conversation transcript
scrollback (just the one live line), no interrupt/barge-in, no device controls.

## Fidelity

No product marks. The recognisable parts are the gradient orb, the state
caption, a single live transcript line, and the two-button call bar — the shared
voice-mode grammar, not any one app's.

## Harvest notes

New — not harvested. `Generative AI` group, completing the audio/voice arc with
`elevenlabs` and `media-player`.
