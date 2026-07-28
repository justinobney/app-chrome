# media-player

Now-playing media player: artwork, scrubber, transport, queue.

**App evoked:** Spotify · **Interactivity:** static · **Instances:** multi

## Copy in

`registry/media-player/chrome.tsx` + `registry/_shared/accent.ts`

## The consumer form of AI-generated audio

`audio-briefing` is the compact widget; this is the full "now playing" surface —
the payoff slide where the podcast the agent made at 6 AM is the thing on the
screen, and the queue is everything else it narrated this week. It's the human,
lean-back end of the pipeline `automation-flow` and `elevenlabs` build.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `title` | `string` | — | Track / episode. |
| `subtitle` | `string` | — | Artist / show / narrator. |
| `eyebrow` | `string` | — | Small label above the title. |
| `artwork` | `"aurora" \| "ember" \| "slate" \| "moss"` | `"aurora"` | Gradient tile; no image to ship. |
| `elapsed` / `duration` | `string` | `"0:00"` | Scrubber times. |
| `progress` | `number` | `0` | 0–1 scrubber fill. |
| `playing` | `boolean` | `true` | Flattens the equaliser when false. |
| `queueLabel` | `string` | `"Next in queue"` | |
| `queue` | `QueueTrack[]` | `[]` | `{ title, meta, active?, badge? }` |
| `accent` | `ChromeAccent` | `"emerald"` | Progress + active row only. |
| `height` | `number` | `560` | |

## Always dark, seeded equaliser

Every media player is dark, so this renders on a fixed dark surface in both
themes (like the terminals). `accent` tints only the progress bar, the shuffle
glyph, and the active queue row — Spotify green by default; the rest is
monochrome.

The artwork's equaliser bars come from a `mulberry32` PRNG in a `useMemo`, not
`Math.random()` in the render body — the boiling-waveform trap. `playing={false}`
flattens them to a resting height.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Everything | **Static.** No state, no handlers, no timers. |
| Transport, scrubber, volume, heart | **Decorative.** |

Screenshot-safe. `progress` and `playing` are props, so a slide sets the frame it
wants; nothing animates on its own.

## Not modelled

No real audio, no seek, no lyrics/transcript view, no fullscreen art animation,
no device-picker, no left library sidebar (this is the now-playing view, not the
whole app).

## Fidelity

No product marks and no Spotify logo — the recognisable parts are the big square
artwork, the centred transport with a white play button, the thin scrubber, and
the queue. Green is the default accent because it *reads* as the category, but
it's a token, swappable per slide.

## Harvest notes

New — not harvested. `audio-briefing` covered the compact brief; this is its
full-screen consumer twin.
