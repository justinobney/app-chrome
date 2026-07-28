# obsidian-vault-tree

Obsidian vault file tree with a staged reveal.

**App evoked:** Obsidian · **Interactivity:** interactive · **Instances:** multi

Pairs with `obsidian-note` — tree on the left, note on the right.

## Copy in

1. `registry/_shared/accent.ts`
2. `registry/obsidian-vault-tree/chrome.tsx`

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `title` | `string` | `"Vault"` | Header text. |
| `items` | `VaultItem[]` | — | `{ name, type, depth, fromStage?, highlight?, badge? }` |
| `stage` | `number` | `0` | Items with `fromStage <= stage` are shown. |
| `selectedName` | `string \| null` | — | Accent wash on the matching row. |
| `onSelect` | `(item) => void` | — | Files only; folders are never clickable. |
| `legend` | `string \| null` | `"Highlighted = created for you"` | Footer. `null` hides it. |
| `accent` | `ChromeAccent` | `"orange"` | Highlighted rows, badges, selection. |

Folders conventionally end in `/`. `depth` is a level, not pixels — each step is
16px.

## The staged reveal

`fromStage` is a **number**, so a deck can step 0 → 1 → 2 → … and reveal as many
tranches as it wants. Items without `fromStage` are always visible.

Rows fade in via `animate-fade-in` when they first render, so advancing `stage`
looks like growth rather than a jump.

## Interactivity

| Affordance | Behaviour |
| --- | --- |
| File click | **Interactive only if `onSelect` is passed.** Folders never respond, even then. |
| `stage` | **Externally driven.** The component holds no stage state — the deck owns it. |
| Row appearance | **Animated** on mount only (CSS). Advancing `stage` animates the new rows; it does not replay existing ones. |
| Everything else | **Static.** No timers. |

## Harvest notes

From `workshops-hub ai-assistant/components/theday/mockups/ProgressiveVault.tsx`.

Changed on the way in:

- `vaultItems` was a module-level const with `Sarah-Chen.md`, `Marcus-Rivera.md`,
  and `Acme-Corp.md` baked in. Now a prop.
- `stages: VaultStage[]` was a union of three literal names
  (`"log-only" | "with-entities" | "full"`) listed on *every* item, so adding a
  fourth stage meant touching every row. Replaced with a single numeric
  `fromStage`.
- It used `text-highlight` / `bg-highlight/10`, the workshops-hub-only token.
  Now `accent`.
- Every folder rendered the `FolderTree` icon — the same glyph as the panel
  header. Now `Folder` for rows, so the header reads as the header.
- The `NEW` badge was a separate `showNewBadge: string[]` prop matched by name;
  it is now a `badge` field on the item, so one array describes the tree.
