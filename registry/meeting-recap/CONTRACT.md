# meeting-recap

Meeting-recap workspace: insights rail, summary column, transcript panel, scrub bar.

**App evoked:** Fireflies / Fathom · **Interactivity:** interactive · **Instances:** multi

## Copy in

`registry/meeting-recap/chrome.tsx` + `registry/_shared/people.tsx`

## The three columns are the point

A recap tool is recognisable because it shows the *same meeting three ways at
once* — measured (talktime, sentiment, counts), summarised (bullets), and
verbatim (transcript). Any one column on its own is just a list, and the
registry already has that: `transcript-list` is the recordings index, this is
one recording opened.

Every panel is optional, so the same component covers "here is the whole
workspace" and "here is only the transcript" without a second entry.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `title` | `string` | — | Top bar and page heading. |
| `breadcrumb` | `string` | `"#My Meetings"` | Before the title. |
| `owner` / `ownerColor` | `string` / `PersonColor` | — / `violet` | Byline + avatar. |
| `meta` | `string` | — | Date and language line. |
| `viewers` | `string` | `"1 View"` | Top-bar counter. |
| `filters` | `InsightChip[]` | `[]` | `{ label, count, color }` |
| `sentiments` | `SentimentRow[]` | `[]` | `{ label, percent, color }` |
| `speakers` | `SpeakerStat[]` | `[]` | `{ name, color, wpm, talktime }` |
| `trackersEmpty` | `string` | — | Renders the empty-state block. |
| `tabs` / `activeTab` | `string[]` / `string` | `["Notes", "AI Skills · 0"]` | First is active by default. |
| `summary` | `SummaryPoint[]` | `[]` | `{ lead, text }` |
| `summaryLabel` | `string` | `"General Summary"` | The selector label. |
| `notes` | `NoteBlock[]` | `[]` | `{ heading, body }` |
| `assistantLabel` | `string` | `"Ask AI"` | Tab beside "Transcript". |
| `transcript` | `TranscriptTurn[]` | `[]` | `{ speaker, color, time, text }` |
| `position` / `duration` / `speed` | `string` | `"00:00"` / `"00:00"` / `"1×"` | Player bar. |
| `showSidebar` / `showTranscript` / `showPlayer` | `boolean` | `true` | |
| `accent` | `ChromeAccent` | `"purple"` | |
| `height` | `number` | `660` | |

`SummaryPoint.lead` is a **separate field, not markdown** in `text`. Bold lead-ins
are the one thing every recap tool renders, and parsing them back out of a
string is how the `obsidian-note` parser earned its test file.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Speaker row | **Interactive.** Click narrows the transcript to that speaker; click again clears. Others drop to 30% opacity. |
| Transcript turn | **Interactive.** Click marks it as the playhead — accent wash, left border, and the player's position figure changes to that turn's time. |
| Tabs, search field, player controls, Share | **Decorative.** |
| Everything else | **Static.** No timers. |

Nothing moves on its own, so it is safe to leave on screen while you talk. Both
interactions are self-contained state — there is no `onSelect`, because a slide
author wants the behaviour, not a callback.

**The player's position figure is derived**, not stored: selecting a turn shows
that turn's `time`, clearing it falls back to `position`. So the scrub bar never
disagrees with the transcript.

## Deliberately simplified

Left out on purpose: AI-skills tab content, the topic-tracker editor, comment
threads, the waveform scrubber, per-turn edit affordances, and the icon rail
down the far left. None of it is legible at slide distance, and each one is a
prop a slide author would have to fill in with something meaningless.

The topic-tracker **empty state** is kept, because an empty panel is a real and
recognisable part of using one of these tools — and it reads as honest rather
than staged.

## Fidelity

No product marks. `assistantLabel` defaults to a generic `"Ask AI"` rather than
any vendor's assistant name — set it only if the slide is genuinely about that
product. Accent defaults to purple, which is the family resemblance without
being anyone's logo.

## Harvest notes

New — not harvested. `transcript-list` (the recordings index) was the only
meeting-recorder chrome in the registry; this is the detail view it implies.
Structure follows a real Fireflies recap page, simplified per above.
