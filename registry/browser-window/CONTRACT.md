# browser-window

Generic browser frame: traffic lights, tab strip, address bar.

**App evoked:** any browser · **Interactivity:** static · **Instances:** multi

## Copy in

`registry/browser-window/chrome.tsx` — no shared dependency.

## What it's for

A force multiplier rather than a component. Wrap `google-docs`, `google-drive`,
`gmail-inbox`, or `linear-issue` and each reads as "a real web app" — so none of
them ship window decoration of their own, and you get to decide per slide
whether the browser is part of the story.

```tsx
<BrowserWindow url="drive.google.com/drive/my-drive" tabs={[{ title: "My Drive", active: true }]}>
  <GoogleDrive items={files} className="border-0 shadow-none" />
</BrowserWindow>
```

Pass `className="border-0 shadow-none"` to the inner chrome so you don't get a
frame inside a frame.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `url` | `string` | — | Address-bar text. Strip the scheme. |
| `tabs` | `BrowserTab[]` | `[]` | `{ title, active?, favicon? }`. `[]` hides the strip. |
| `secure` | `boolean` | `true` | Lock icon vs globe. |
| `showNavButtons` | `boolean` | `true` | Back / forward / reload. |
| `showTrafficLights` | `boolean` | `true` | macOS window dots. |
| `showTabControls` | `boolean` | `false` | New-tab `+` and per-tab `×`. |
| `bodyHeight` | `number` | — | Fixed body height in px. Omit to size to content. |
| `surface` | `"app" \| "page"` | `"app"` | `page` gives the body a grey backing for document apps. |
| `children` | `ReactNode` | — | The wrapped chrome. |

`favicon` is a single emoji or character — no image loading, nothing to ship.

**Strip the scheme from `url`.** Real browsers hide `https://`, and the lock
icon already says it. `"drive.google.com/drive/my-drive"` reads right;
`"https://drive.google.com"` reads like a 2015 screenshot.

## Traffic-light placement

When `tabs` is non-empty the dots sit in the tab strip; with no tabs they move
into the address bar row. That's how real browsers lay out, and getting it wrong
is one of those details that makes a mockup feel off without anyone being able
to say why.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Everything | **Static.** No state, no handlers, no timers. |
| Tabs | **Decorative.** `active` is a prop; clicking does nothing. |
| Address bar | **Decorative.** No input element. |
| Body | Scrolls if `bodyHeight` is set and content overflows. |

The wrapped child keeps its own interactivity — wrapping `google-sheets` in this
still gives you clickable cells.

## Fidelity

No browser branding — no Chrome/Safari/Arc mark, no profile avatar, no extension
icons. Deliberately generic so it doesn't date the slide.
