# audio-briefing

Audio player with a waveform and a transcript that reveals in time with playback.

**App evoked:** Fireflies / Plaud / any voice-memo player · **Interactivity:** animated · **Instances:** multi

## Copy in

1. `registry/_shared/accent.ts`
2. `registry/audio-briefing/chrome.tsx`

## No audio is played

The timeline is simulated. There is no `<audio>` element and no asset. On a slide
this is what you want: no autoplay-policy block, nothing to ship alongside the
deck, scrubbing is free, and the transcript timing is exact every run.

If you later need real audio, keep these props and drive `progress` from
`timeupdate` — the render path does not care where the number comes from.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `title` | `string` | — | Track title. |
| `meta` | `string` | — | Dimmed text after the title, e.g. a date. |
| `lines` | `BriefingLine[]` | — | `{ text, at, tone? }`. `at` is ms from start. |
| `duration` | `number` | last `at` + 1400 | Total run time in ms. |
| `accent` | `ChromeAccent` | `"orange"` | Play button, played bars, progress wash. |
| `autoPlay` | `boolean` | `false` | Start on mount. |
| `emptyText` | `string` | `"Press play…"` | Shown before first play. |
| `transcriptHeight` | `number` | `200` | Viewport height in px. |
| `barCount` | `number` | `50` | Waveform bars. |
| `seed` | `number` | `1` | Change to re-roll the waveform shape. |
| `showTranscript` | `boolean` | `true` | `false` gives a bare player. |
| `onComplete` | `() => void` | — | Fires once when progress hits 100%. |

`BriefingLine.tone`: `"default"` · `"accent"` · `"warn"` (amber) · `"muted"`
(dimmed + indented, for bulleted items). An empty `text` renders as a spacer.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Play / pause | **Interactive.** Toggles a 50ms interval. Resumes from current position. |
| Waveform | **Interactive.** Click anywhere to scrub. Works while playing or paused. |
| Played bars | **Animated.** Fill with the accent as progress passes them. |
| Transcript | **Animated.** Lines appear when `at` ≤ elapsed, and the viewport auto-scrolls to the newest line. |
| `onComplete` | Fires once at 100%. Use it to advance the slide or reveal a takeaway. |

**This component moves on its own once played.** If a slide should start clean,
remount it — change its React `key`. There is no imperative reset.

## Timing

Total run defaults to the last line's `at` + 1400ms, so a briefing whose last
line lands at 12600ms runs ~14s. Setting `duration` **rescales**: lines still
appear at their absolute `at` values, so a shorter `duration` clips the tail.
To speed up the whole thing, scale the `at` values, not `duration`.

## Harvest notes

From `workshops-hub ai-assistant/components/theday/scenes/WhatIfScene.tsx` step 1.

**Bug fixed:** the original computed each bar's height with `Math.random()`
inside the render body. Because progress ticked every 50ms, all 50 bars
re-rolled ~20×/second and the waveform visibly boiled during playback. Heights
are now produced by a seeded PRNG inside `useMemo`.

**De-domed:** line emphasis was `line.text.includes("Sarah")` /
`.includes("Marcus")` / `.includes("action item")`. That is now the `tone` field.

## Fidelity

Generic player chrome — no product mark. Name a real product only if the slide
is actually about that product.
