import DocExtract, { type DocRegion, type ExtractField } from "./chrome";
import type { Demo } from "../_shared/gallery";

/**
 * A business card → CRM fields, the exact pipeline `phone-frame` snaps and
 * `crm-record` receives. Card is CSS so the entry ships nothing; regions link to
 * fields by id.
 */
export const sampleRegions: DocRegion[] = [
  { id: "name", x: 8, y: 20, w: 55, h: 16 },
  { id: "title", x: 8, y: 38, w: 48, h: 10 },
  { id: "company", x: 8, y: 60, w: 44, h: 12 },
  { id: "email", x: 8, y: 74, w: 60, h: 9 },
  { id: "phone", x: 8, y: 84, w: 40, h: 9 },
];

export const sampleFields: ExtractField[] = [
  { label: "Name", value: "Sarah Chen", confidence: 0.99, region: "name" },
  { label: "Title", value: "VP Operations", confidence: 0.97, region: "title" },
  { label: "Company", value: "Northwind Logistics", confidence: 0.98, region: "company" },
  { label: "Email", value: "sarah@northwind-logistics.com", confidence: 0.93, region: "email", mono: true },
  { label: "Phone", value: "+1 (415) 555-0148", confidence: 0.84, region: "phone", mono: true },
];

/** A business card, entirely CSS — no image asset. */
function BusinessCard() {
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-white to-zinc-100 p-4 flex flex-col text-zinc-800">
      <div className="w-7 h-7 rounded bg-zinc-800 mb-2" />
      <div className="text-lg font-bold leading-tight">Sarah Chen</div>
      <div className="text-[11px] text-zinc-500">VP Operations</div>
      <div className="mt-auto space-y-0.5">
        <div className="text-[12px] font-semibold">Northwind Logistics</div>
        <div className="text-[10px] text-zinc-500">sarah@northwind-logistics.com</div>
        <div className="text-[10px] text-zinc-500">+1 (415) 555-0148</div>
      </div>
    </div>
  );
}

export const demo: Demo = {
  stageWidth: 860,
  knobs: [
    {
      name: "accent", label: "Accent", type: "select",
      options: ["emerald", "blue", "purple", "orange", "amber"], default: "emerald",
    },
    { name: "showAction", label: "Create-record action", type: "boolean", default: true },
    { name: "height", label: "Height", type: "number", min: 380, max: 700, step: 20, default: 520 },
  ],
  render: (v) => (
    <DocExtract
      height={v.height as number}
      accent={v.accent as "emerald"}
      docLabel="business-card.jpg"
      regions={sampleRegions}
      fields={sampleFields}
      action={v.showAction ? "Create Attio record" : null}
    >
      <BusinessCard />
    </DocExtract>
  ),
};
