# claude-design

Claude Design home: the create prompt, template gallery, and project table.

**App evoked:** Claude Design · **Interactivity:** static · **Instances:** multi

Sibling of `claude-design-canvas`, which is the editor you land in from here.

## Copy in

`registry/claude-design/chrome.tsx` — no shared dependency.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `appName` / `badge` | `string` | `"Claude Design"` / `"Beta"` | Header. |
| `heading` | `string` | `"What should we create?"` | Serif hero. |
| `promptText` | `string` | — | Text sitting in the prompt box. |
| `designSystem` | `string` | `"None"` | Design-system selector value. |
| `template` | `string` | `"None"` | Template selector value. |
| `model` | `string` | `"Opus 4.8"` | Model selector value. |
| `templates` | `DesignTemplate[]` | six defaults | `{ label, kind? }` |
| `tabs` / `activeTab` | `string[]` / `string` | Projects… | Table tabs. |
| `projects` | `DesignProject[]` | `[]` | `{ name, lastViewed, owner?, thumbnail? }` |
| `showTemplates` / `showProjects` | `boolean` | `true` | Section visibility. |
| `userInitial` | `string` | `"J"` | Header avatar. |

`DesignTemplate.kind`: `mobile | slides | document | wireframe | animation | ui`,
each with its own icon. `DesignProject.thumbnail`: `dark | light | accent` — a
flat colour block, not an image, so there's nothing to ship.

## The three selector pills are the identity

A prompt box with a send button could be any AI product. **Design system /
Template / Model** sitting under it is what makes this Claude Design — it says
the output is constrained by a system you already defined. The design-system
pill gets the purple feather treatment for exactly that reason.

Set `designSystem` to a real-sounding system name rather than leaving it
`"None"` whenever the slide is about working *within* a design system.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Everything | **Static.** No state, no handlers, no timers. |
| Selectors, tabs, view toggle, search | **Decorative.** |
| Template gallery | Scrolls horizontally if it overflows. |

Screenshot-safe.

## Not modelled

No open dropdowns, no grid view for the project table (the toggle renders with
list active), no starred filtering, no hover row actions.

## Fidelity

No Anthropic wordmark or Claude logo — "Claude Design" is set in the serif face
as plain text. The peach send button and purple design-system chip approximate
the product's palette without copying brand assets.
