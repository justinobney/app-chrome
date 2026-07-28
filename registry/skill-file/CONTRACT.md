# skill-file

Instruction-file viewer with a connected-tools rail.

**App evoked:** none — a generic instruction / runbook file · **Interactivity:** interactive · **Instances:** multi

## Copy in

`registry/skill-file/chrome.tsx` — no shared dependency. You supply icons, so
`lucide-react` is the only import beyond `cn`.

## What it's for

The **bidirectional cross-highlight** is the whole point:

- Hover a tool in the rail → every instruction line using it lights up.
- Hover an instruction line → its tools light up in the rail.
- Click a tool → scrolls to its first usage.

That answers "which steps actually touch which integration?" in one gesture.
Without it, a file like this on a slide is just a screenshot of text.

## Deliberately not platform-specific

This is the one entry in the registry that evokes **no product**. It is not
Claude Code's `SKILL.md`, not `.cursorrules`, not an n8n workflow — there is no
YAML frontmatter block, no `.claude/skills/…` path, no vendor mark, and the
`app` field is `"Instruction file"` rather than a product name.

That is a decision, not an oversight. The subject is the *relationship between
steps and the tools they execute*, which every one of those formats shares.
Dressing it as one vendor's file format would date the component and shrink the
set of slides it can appear on.

If a deck genuinely needs a specific product's file — real frontmatter, a real
path — that is a **new entry**, not a prop on this one.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `filename` | `string` | — | Title-bar text, e.g. `"daily-briefing.md"`. |
| `lines` | `SkillLine[]` | — | `{ text, tools?, level? }` |
| `tools` | `SkillTool[]` | — | `{ key, label, color, Icon }` |
| `railLabel` | `string` | `"Connected Tools"` | Rail header. |
| `showRail` | `boolean` | `true` | Hide for a plain file view. |
| `bodyHeight` | `number` | `400` | Instruction viewport in px. |
| `headerNote` | `string` | `"N integrations"` | Replaces the derived counter. |

`SkillLine.level`: `"h1"` (document title, gets a `#` prefix), `"h2"` (numbered
section, `##`), omitted for a body step. An empty `text` renders as a spacer.

`SkillTool.Icon` is any component taking `{ className }` — pass a lucide icon
directly. `SkillTool.color` is one of `blue purple indigo amber violet pink
emerald rose`, and drives the icon fill, the rail glow, and the per-line badge.

## Derived state

**Tools not referenced by any line render dimmed and non-interactive**, and the
header counts only tools actually used. So you can pass your whole MCP roster as
`tools` and let the skill's own content decide what lights up — which is the
honest version of "6 integrations".

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Rail hover | **Interactive.** Highlights matching lines. Disabled tools don't respond. |
| Line hover | **Interactive.** Highlights that line's tools in the rail and its badges. Lines with no tools don't respond. |
| Rail click | **Interactive.** `scrollIntoView({ block: "center" })` on first usage. |
| Everything else | **Static.** No timers. |

Nothing moves on its own, so it's safe to leave up while you talk — but the
payoff needs a mouse. For a slide you won't touch, screenshot it with one tool
hovered, or set `showRail={false}` and let it be a plain file.

## Theme-aware

Like `code-editor` and the terminals, this follows the gallery's light/dark
toggle — a light editor surface in light mode, the dark file under `.dark`
(surfaces are light-base + `dark:`). It does not use `accent`.

## Harvest notes

From `workshops-hub ai-assistant/components/theday/scenes/RealSystemScene.tsx`.

The original was a full scene: two command-selector buttons, two hard-coded
instruction arrays (`dayStartCode`, `transcriptCode`), and an `mcpDefinitions`
map with six entries baked in.

- The **command selector belongs to the deck**, not the chrome — render two
  `skill-file`s, or swap `lines`. Keeping it would have hard-coded "two
  commands" into every future use.
- `mcpDefinitions` became the `tools` prop. Its per-tool `color`/`textColor`/
  `glowColor` triple collapsed into one `color` union.
- The original built glow classes by interpolation (`` `${mcp.color}/20
  ${mcp.glowColor}` ``), which Tailwind's scanner cannot see — those styles were
  never emitted. Now static strings from `TOOL_STYLE`.

## Fidelity

Generic — no product marks. The tool labels and icons are yours to choose.
