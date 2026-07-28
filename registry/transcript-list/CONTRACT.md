# transcript-list

Meeting-recorder recent-recordings list.

**App evoked:** Fireflies / Otter / Plaud · **Interactivity:** interactive · **Instances:** multi

## Copy in

1. `registry/_shared/accent.ts`
2. `registry/transcript-list/chrome.tsx`

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `appName` | `string` | `"Meeting Recorder"` | Header label. |
| `subtitle` | `string` | `"Recent Transcripts"` | Right-hand header label. |
| `items` | `TranscriptItem[]` | — | `{ id, title, duration, attendees, date, badge?, emphasised? }` |
| `connected` | `boolean` | `true` | `false` renders the empty state. |
| `emptyText` | `string` | `"Transcription not connected"` | Empty-state copy. |
| `selectedId` | `string \| null` | — | Accent wash + left border + rotated chevron. |
| `onSelect` | `(item) => void` | — | Makes rows clickable. |
| `accent` | `ChromeAccent` | `"purple"` | Mic icon, badge, selection. |

`duration` (`"48 min"`), `attendees` (a count, not a list), and `date`
(`"Today"`, `"Feb 14"`) are all free-form and rendered as-is.

`emphasised` accents a row's title — for the one recording the slide is about.
`badge` adds a small pill after the title (`"NEW"`).

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Row click | **Interactive only if `onSelect` is passed.** |
| `selectedId` | **Controlled.** The component holds no selection state — you own it. The gallery demo wraps it in a tiny stateful component to show the row states. |
| Chevron | **Animated on selection.** Rotates 90° and takes the accent colour. CSS transition, no timer. |
| Empty state | **Static.** `connected={false}` replaces the list. |

Fully controlled, so this composes cleanly with `audio-briefing` — select a row,
swap the player's `lines`.

## Harvest notes

From `workshops-hub ai-assistant/components/theday/mockups/TranscriptListMockup.tsx`:

- It imported `mockTranscripts` directly rather than taking a prop.
- The emphasised row was chosen by `transcript.id === "tr_001"`, and the NEW
  badge by `isAcme && index === 0`. Both are now fields on the item.
- `transcript.attendees` was an array whose `.length` was displayed; the prop is
  now just the number, since nothing rendered the names.

## Fidelity

`appName` defaults to a generic placeholder — the original said "Listen-Bot 3000",
which is a joke, not a product. Name a real product only when the slide is
genuinely about that product, and keep the mark generic either way.
