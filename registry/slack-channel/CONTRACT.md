# slack-channel

Slack channel view with avatars, reactions, and thread counts.

**App evoked:** Slack · **Interactivity:** animated · **Instances:** multi

## Copy in

`registry/slack-channel/chrome.tsx` — no shared dependency.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `channel` | `string` | — | Rendered after a `#`. Don't include the `#`. |
| `messages` | `SlackMessage[]` | — | `{ id?, avatar, name, time, text, reactions?, replies? }` |
| `animate` | `boolean` | `false` | Stagger messages in on mount. |
| `stagger` | `number` | `150` | Ms between staggered messages. |

`avatar` is a string — an emoji or a single letter — rendered in a rounded
square. No image loading, so nothing to ship with the deck and nothing to fail
on a conference network.

`time` is free-form (`"9:47 AM"`). `replies` omitted or `0` hides the thread line.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Message stagger | **Animated** when `animate`. Pure CSS `animation-delay` — no timers, no state. |
| Row hover | **Interactive.** Background wash, like real Slack. Always on. |
| Reply link | **Decorative.** Styled as a link and hover-underlines, but opens nothing. |
| Reactions | **Decorative.** Not clickable, counts don't change. |

**Replaying the stagger requires a remount.** Because the animation is CSS-only,
it runs once when the element mounts. Change the component's React `key` to
replay — that's what the gallery's Replay button does.

`animate` also starts messages at `opacity-0`. If the animation is somehow
suppressed (`prefers-reduced-motion` in some setups), messages could stay
invisible — prefer `animate={false}` for a slide you can't rehearse.

## Harvest notes

From `workshops-hub programming-llms/components/theday/mockups/SlackMockup.tsx`.

The original exported two fixtures — `productionHellMessages` and
`successMessages` — from the same module as the component, so copying the
component dragged the scenario along. Both moved to `demo.tsx` (as
`incidentThread` / `shipThread`) and were de-named.

`thread` was renamed to `replies`, since it held a reply count, not a thread.

## Fidelity

Layout and proportions only — no Slack logo, no brand aubergine, no real emoji
reaction chrome. That's deliberate for public talks.
