import VisionPlayground, { type VisionParam } from "./chrome";
import type { Demo } from "../_shared/gallery";

/**
 * A shelf photo → structured stock counts, the axis-2 console form of the same
 * task `vision-detect` shows visually. Output is JSON, because "give me
 * structured data from an image" is the thing you're actually building.
 */
export const sampleParams: VisionParam[] = [
  { label: "Detail", display: "high" },
  { label: "Max tokens", display: "1024" },
  { label: "Format", display: "json" },
];

const sampleOutput = `{
  "objects": [
    { "label": "pallet",   "count": 2, "conf": 0.96 },
    { "label": "forklift", "count": 1, "conf": 0.91 },
    { "label": "person",   "count": 1, "conf": 0.88 },
    { "label": "hazard",   "count": 1, "conf": 0.76 }
  ],
  "aisle_clear": false,
  "note": "Person within 2m of an active forklift."
}`;

function ShelfPhoto() {
  return (
    <div className="absolute inset-0 bg-gradient-to-b from-zinc-500 to-zinc-700">
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-zinc-400/50" />
      <div className="absolute top-1/3 inset-x-6 h-1 bg-zinc-800/30" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_25%,rgba(255,255,255,0.18),transparent_60%)]" />
    </div>
  );
}

export const demo: Demo = {
  stageWidth: 980,
  knobs: [
    { name: "running", label: "Running", type: "boolean", default: false },
    { name: "showGetCode", label: "Get code", type: "boolean", default: true },
    {
      name: "accent", label: "Accent", type: "select",
      options: ["orange", "blue", "purple", "emerald", "amber"], default: "orange",
    },
    { name: "height", label: "Height", type: "number", min: 460, max: 820, step: 20, default: 620 },
  ],
  render: (v) => (
    <VisionPlayground
      height={v.height as number}
      accent={v.accent as "orange"}
      name="shelf audit"
      model="claude-opus-4-8 · vision"
      image={<ShelfPhoto />}
      prompt="Count every object by class and flag any safety issue. Return JSON."
      outputLabel="Output · JSON"
      output={<pre className="font-mono text-[12px] whitespace-pre-wrap">{sampleOutput}</pre>}
      params={sampleParams}
      running={v.running as boolean}
      showGetCode={v.showGetCode as boolean}
    />
  ),
};
