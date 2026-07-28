# google-drive

Google Drive file browser — list or grid.

**App evoked:** Google Drive · **Interactivity:** interactive · **Instances:** multi

## Copy in

`registry/google-drive/chrome.tsx` — no shared dependency.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `title` | `string` | `"Google Drive"` | Header text. |
| `location` | `string` | `"My Drive"` | Right-hand header label. |
| `items` | `DriveItem[]` | — | `{ name, kind, depth?, modified?, owner?, highlight?, id? }` |
| `defaultView` | `"list" \| "grid"` | `"list"` | Uncontrolled initial view. |
| `view` | `"list" \| "grid"` | — | Controlled view. |
| `onViewChange` | `(view) => void` | — | Fires on toggle click. |
| `showViewToggle` | `boolean` | `false` | The list/grid switch. |
| `showModified` | `boolean` | `false` | Modified column in list view. |
| `selectedId` | `string \| null` | — | Blue wash on the matching row. |
| `onSelect` | `(item) => void` | — | Makes rows clickable. |
| `maxHeight` | `number` | `320` | Scroll cap in px. |

`kind`: `folder | doc | sheet | slide | pdf | image | text`, each with its own
icon and colour.

## The before/after argument

`depth` is what makes this one component instead of two. Omit it and you get a
flat listing — the "random names, no structure" mess. Set it and you get a
nested tree — the same content, organised. Render two side by side and the
argument makes itself:

```tsx
<GoogleDrive items={messyFiles} />       {/* no depth */}
<GoogleDrive items={structuredFiles} />  {/* depth 0..3 */}
```

Both fixtures ship in `demo.tsx`.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| View toggle | **Interactive** when `showViewToggle`. Uncontrolled by default. |
| Row click | **Interactive only if `onSelect` is passed.** |
| Row hover | Always on — a light wash, as in the real product. |
| Everything else | **Static.** No timers. |

**Controlled-view gotcha:** passing `view` without `onViewChange` freezes the
toggle — it renders but clicking does nothing. Use `defaultView` unless a slide
step is driving the view. The gallery demo uses `defaultView` plus a changing
`key` for exactly this reason.

## Harvest notes

From `workshops-hub ai-assistant/components/theday/scenes/MemoryIntroScene.tsx`,
which rendered `messyDriveFiles` and `structuredDriveFiles` inline as two
separate hard-coded blocks of JSX inside the scene.

- Both lists became the `items` prop, and the two shapes collapsed into one
  component distinguished by `depth`.
- File type came from a per-item emoji string (`"📄"`, `"📁"`, `"📝"`). Now the
  `kind` union with typed icons, so a fixture can't emit an arbitrary glyph and
  colours stay consistent.
- The structured list carried both `isFolder: true` and `icon: "📁"` — two
  sources of truth for the same fact. Now just `kind: "folder"`.

## Fidelity

Generic cloud icon, no Drive logo, lucide type icons rather than Google's.
