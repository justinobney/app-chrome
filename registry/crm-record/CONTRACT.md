# crm-record

CRM record: identity header, pipeline bar, properties rail, activity timeline.

**App evoked:** Attio · **Interactivity:** static · **Instances:** multi

## Copy in

`registry/crm-record/chrome.tsx` + `registry/_shared/accent.ts` +
`registry/_shared/people.tsx`

## Where the pipeline lands

`agent-approval` proposes a learning about a person; `notion-workspace` and the
Obsidian entries file it as a *note*. This is the **business** home for that
fact — the record a founder opens before a call. Put it in a deck beside those
and the loop reads as complete: meeting → recap → learning → the record moves.

The **timeline is the point**. Entries an automation wrote (`bySystem`) carry a
sparkle icon and an "Automated" chip and sit inline with the ones a human did —
that adjacency is the whole argument that the system did real work.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `name` | `string` | — | Record title. |
| `company` | `string` | — | Sub-line by the name. |
| `avatarColor` | `PersonColor` | `"violet"` | |
| `recordType` | `string` | `"Contact"` | Pill by the name. |
| `headline` | `string` | — | Accent figure, e.g. `"$48,000 · Pilot"`. |
| `stages` | `string[]` | `[]` | Pipeline, left to right. |
| `currentStage` | `number` | `0` | Index into `stages`. |
| `fields` | `CrmField[]` | `[]` | Properties rail. |
| `timeline` | `TimelineEntry[]` | `[]` | Activity feed. |
| `accent` | `ChromeAccent` | `"blue"` | |
| `height` | `number` | `620` | |

`CrmField`: `{ label, text?, tags?, person?, mono? }`. Tag colour is a
`PersonColor` read through `_shared/people.tsx`, so the chip palette matches the
avatars instead of inventing a second one.

`TimelineEntry`: `{ kind, title, detail?, actor?, time, bySystem? }`. `kind`
(`note` · `email` · `call` · `meeting` · `stage` · `task`) picks the icon;
`bySystem` overrides it with the sparkle and adds the chip.

## `bySystem` is a field, not an inference

Nothing here reads the text to decide an entry "looks automated". A slide author
states which entries the agent wrote. Colouring by content is the exact defect
this registry was built to stop.

## Pipeline is derived from one index

Stages before `currentStage` render in the accent wash, the current one solid,
the rest muted. Pass the index and the whole bar follows — you never colour
segments by hand, and it cannot show two "current" stages.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Everything | **Static.** No state, no handlers, no timers. |
| Star, Log activity, More | **Decorative.** |

Screenshot-safe and safe to leave up. There is no `onSelect` — a record is a
thing you show, not a thing you click through, on a slide.

## Not modelled

No tabs (email/files/tasks views), no inline editing, no relationship graph, no
enrichment popovers, no comment threads, no board/table list view — this is one
record opened, not the CRM.

## Fidelity

No product marks. The default leans **Attio** — clean, neutral, blue accent,
AI-native — because that reads as the modern CRM and ages well. For a marketer
audience whose room lives in **HubSpot**, swap `accent` to `orange` and retitle a
couple of fields; recognition is the whole value, and "the automation touched
the CRM *I* use" is the stronger beat. Skip **Salesforce** unless the slide is
explicitly about an enterprise sales org. Either way the recognisable parts are
the arrangement — avatar identity header, a horizontal pipeline, a properties
rail, a timeline — not a logo; the email domain and figures are invented.

## Harvest notes

New — not harvested. The registry modelled the *notes* home for a learning
twice (Obsidian, Notion) and the *business* home zero times.
