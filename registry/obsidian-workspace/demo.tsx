import { useState } from "react";
import ObsidianWorkspace from "./chrome";
import ObsidianVaultTree, { type VaultItem } from "../obsidian-vault-tree/chrome";
import ObsidianNote from "../obsidian-note/chrome";
import type { Demo } from "../_shared/gallery";

/**
 * The vault an agent writes into — pairs with `agent-approval`, which is the
 * gate standing between a meeting recap and these files.
 */
export const vaultItems: VaultItem[] = [
  { name: "Entities/", type: "folder", depth: 0 },
  { name: "People/", type: "folder", depth: 1 },
  { name: "Sarah-Chen.md", type: "file", depth: 2 },
  { name: "Marcus-Rivera.md", type: "file", depth: 2 },
  { name: "Organizations/", type: "folder", depth: 1 },
  { name: "Northwind-Logistics.md", type: "file", depth: 2, highlight: true },
];

export const notes: Record<string, string> = {
  "Northwind-Logistics.md": `---
type: organization
---

# Northwind Logistics

## Notes (from dictation)

- Initial notes from pre-meeting prep
- Agreed to a 4-week pilot engagement

*(awaiting confirmation to add new learnings)*`,

  "Sarah-Chen.md": `---
type: person
org: [[Northwind Logistics]]
---

# Sarah Chen

## What she owns

- Weekly reporting, currently **6 hours every Friday**
- Signs off on the pilot scope

## Open

- [ ] Send the integration one-pager
- [x] Share pilot timeline`,

  "Marcus-Rivera.md": `---
type: person
org: [[Northwind Logistics]]
---

# Marcus Rivera

## Position

- Wants specifics on the integration approach before committing
- Not blocking, but will not sign without them`,
};

function VaultWorkspace({ view, height }: { view: "source" | "preview"; height: number }) {
  const [selected, setSelected] = useState("Northwind-Logistics.md");

  return (
    <ObsidianWorkspace
      title="Vault"
      height={height}
      sidebarWidth={230}
      sidebar={
        <ObsidianVaultTree
          title={null}
          frame={false}
          items={vaultItems}
          selectedName={selected}
          onSelect={(item) => setSelected(item.name)}
          legend={null}
        />
      }
    >
      <ObsidianNote
        // Remount so the note's own view state follows the knob.
        key={`${selected}-${view}`}
        frame={false}
        filename={selected}
        content={notes[selected] ?? ""}
        appLabel={null}
        defaultView={view}
        maxHeight="100%"
      />
    </ObsidianWorkspace>
  );
}

export const demo: Demo = {
  stageWidth: 900,
  knobs: [
    {
      name: "view", label: "Note view", type: "select",
      options: ["source", "preview"], default: "source",
    },
    { name: "height", label: "Height", type: "number", min: 320, max: 700, step: 20, default: 420 },
  ],
  render: (v) => (
    <VaultWorkspace view={v.view as "source" | "preview"} height={v.height as number} />
  ),
};
