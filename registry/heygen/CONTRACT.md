# heygen

AI avatar video generator: video canvas, script, avatar/voice, scene strip.

**App evoked:** HeyGen / Synthesia · **Interactivity:** static · **Instances:** multi

## Copy in

`registry/heygen/chrome.tsx` + `registry/_shared/people.tsx`

## Axis-2 generative video

The tool that turns a script into a talking-head video — a product update, an
onboarding clip, personalised outreach — with no camera. Pairs with `elevenlabs`
(the voice that drives it) and `media-player` (the audio-only cousin). It's the
"we made a video without filming" surface.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `script` | `string` | — | The line the avatar speaks; also the caption. |
| `projectTitle` | `string` | `"Untitled video"` | Top bar. |
| `avatarName` | `string` | `"Presenter"` | Also the CSS-portrait initials. |
| `avatarColor` | `PersonColor` | `"blue"` | Portrait gradient. |
| `presenter` | `ReactNode` | — | Custom presenter, overrides the portrait. |
| `voiceName` | `string` | `"Voice"` | |
| `aspect` | `"16:9" \| "9:16" \| "1:1"` | `"16:9"` | Canvas shape. |
| `scenes` | `Scene[]` | `[]` | `{ label, seconds, active? }` |
| `duration` | `string` | `"0:30"` | Overlay chip. |
| `generating` | `boolean` | `false` | Generate button reads "Generating…". |
| `height` | `number` | `620` | |

The presenter is a **CSS portrait** — initials on a gradient — so nothing ships
as an image; pass `presenter` for a real avatar. Scene widths are proportional
to `seconds`, and the character count and scene count are derived from `script`
and `scenes` (never disagree with what's shown).

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Everything | **Static.** No state, no handlers, no timers. |
| Generate, Export, format toggle, scene "+" | **Decorative.** |

Screenshot-safe. `aspect` and `active` scene are props, so a slide picks the
frame.

## Not modelled

No real video playback, no avatar library, no timeline scrubbing within a scene,
no background/template picker, no captions editor, no multi-avatar staging.

## Fidelity

No product marks. Violet action colour, a presenter on a dark stage with a
caption bar, a proportional scene strip, and a format selector are the
recognisable HeyGen/Synthesia shape without a logo or a real face.

## Harvest notes

New — not harvested. `Generative AI` group, beside `elevenlabs` (audio) and
`voice-orb` (voice interface).
