import ObsidianNote, { type NoteView } from "./chrome";
import { ACCENT_NAMES, type ChromeAccent } from "../_shared/accent";
import type { Demo } from "../_shared/gallery";

/**
 * Fixture content. Deliberately generic — swap wholesale for your deck's story.
 * Note that `[[wikilinks]]` render as accent-coloured links in preview and stay
 * as literal brackets in source, which is the Obsidian tell.
 */
export const sampleNote = `# Daily Note — February 15, 2026

## Today's Schedule

| Time     | Event                 | With                                  |
|----------|-----------------------|---------------------------------------|
| 9:00 AM  | Team Standup          | Team                                  |
| 2:00 PM  | Partner Discussion    | [[A. Rivera]], [[J. Okafor]]          |
| 5:00 PM  | End of Day Review     | Solo                                  |

## Prep: Partner Meeting

**Context**: Follow-up on Q1 deliverables

### Key People
- **[[A. Rivera]]** — VP of Operations
  - Focused on efficiency gains
  - Pain point: weekly reporting takes 6 hours
- **[[J. Okafor]]** — Project Lead
  - Technical, will want integration specifics

### Open Items from Last Meeting
- [x] Share the revised timeline
- [ ] Send updated integration proposal (due: end of week)
- [ ] Review their current workflow documentation

### Questions to Ask
- What's the timeline pressure on their side?
- Who else needs to sign off?`;

export const demo: Demo = {
  stageWidth: 760,
  knobs: [
    { name: "view", label: "View", type: "select", options: ["preview", "source"], default: "preview" },
    { name: "showViewToggle", label: "View toggle", type: "boolean", default: true },
    { name: "highlight", label: "Highlight 2pm row", type: "boolean", default: true },
    { name: "accent", label: "Accent", type: "select", options: ACCENT_NAMES, default: "orange" },
  ],
  render: (v) => (
    <ObsidianNote
      filename="2026-02-15.md"
      content={sampleNote}
      view={v.view as NoteView}
      showViewToggle={v.showViewToggle as boolean}
      highlightRows={v.highlight ? ["2:00 PM"] : []}
      accent={v.accent as ChromeAccent}
    />
  ),
};
