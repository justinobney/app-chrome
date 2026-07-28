# phone-frame

Phone device frame — a content-agnostic wrapper for the pocket.

**App evoked:** iOS phone · **Interactivity:** static · **Instances:** multi

## Copy in

`registry/phone-frame/chrome.tsx` — plus whatever you put inside. The demo's
Messages arrangement also uses `registry/_shared/people.tsx`.

## The missing device category

Every other frame here is a desktop window (`browser-window`) or a recorder
(`recorder-device`). A founder's capture and interrupts happen on a phone, and
nothing here could hold them. This is `browser-window` for the pocket: it knows
nothing about its contents.

Because the frame *is* the recognisable thing, the frame is the whole component
— bezel, dynamic island, status bar, home indicator — and `children` is your
screen.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | The screen. |
| `time` | `string` | `"9:41"` | Status-bar clock. |
| `topStyle` | `"island" \| "notch" \| "none"` | `"island"` | The cut-out at the top. |
| `statusTone` | `"dark" \| "light"` | `"dark"` | Glyph colour — dark on a light screen. |
| `showStatusBar` | `boolean` | `true` | Hide it when the screen draws its own clock (a lock screen). |
| `showHomeIndicator` | `boolean` | `true` | |
| `screenClassName` | `string` | `bg-card` | Screen background behind `children`. |
| `width` | `number` | `300` | Height follows the phone ratio (×2.06). |

## Two arrangements in the demo

- **Lock screen** — a big clock and a stack of notifications the agent posts to.
  It hides the frame's status bar (`showStatusBar={false}`) and draws its own,
  which is what a real lock screen does.
- **Messages** — an iMessage thread: the founder texts the assistant, it texts
  back the brief. Blue out-bubbles, grey in-bubbles, the composer pill.

Both live in `demo.tsx`. The frame stays generic so a slide can drop an app
screen, a Slack push, or a single full-bleed notification in instead.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| Frame | **Static.** No state, no timers. |
| Contents | **Whatever you put in them.** |

Screenshot-safe. The status bar glyphs are decorative.

## The tone gotcha

`statusTone` and `screenClassName` have to agree: a `light` tone on a light
`bg-card` screen renders white glyphs on white and disappears. The demo pairs
`light` tone with the dark lock-screen gradient, and `dark` tone with the light
Messages screen. If your status bar vanishes, that pairing is the reason.

## Not modelled

No app grid / home screen, no control centre, no keyboard, no swipe gestures,
no Face-ID sheet, no landscape. It is a still frame, not an emulator.

## Fidelity

No carrier name, no real wallpaper image (the lock screen is a CSS gradient).
The island, status glyphs and home indicator are the recognisable shape; nothing
is Apple's actual artwork.

## Harvest notes

New — not harvested, though the Ignite deck's hand-rolled `SmsThread` proved the
need. Built as a wrapper so it never has to be rebuilt per screen.
