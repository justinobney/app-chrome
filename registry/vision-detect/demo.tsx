import VisionDetect, { type DetectionBox } from "./chrome";
import type { Demo } from "../_shared/gallery";

/**
 * A warehouse-shelf scene, drawn in CSS so the entry stays self-contained — the
 * "count what's on the shelf" use a logistics founder actually has. Boxes are
 * data; the image is just a backdrop.
 */
export const sampleBoxes: DetectionBox[] = [
  { label: "pallet", confidence: 0.98, x: 6, y: 55, w: 26, h: 38, color: "emerald" },
  { label: "pallet", confidence: 0.94, x: 36, y: 57, w: 25, h: 36, color: "emerald" },
  { label: "forklift", confidence: 0.91, x: 64, y: 44, w: 30, h: 46, color: "blue" },
  { label: "person", confidence: 0.88, x: 47, y: 30, w: 9, h: 30, color: "amber" },
  { label: "hazard sign", confidence: 0.76, x: 3, y: 10, w: 12, h: 14, color: "rose" },
  { label: "box", confidence: 0.72, x: 22, y: 40, w: 10, h: 12, color: "violet" },
];

/** A stylised warehouse, entirely CSS — no image asset to ship. */
function WarehouseScene() {
  return (
    <div className="absolute inset-0 bg-gradient-to-b from-zinc-600 to-zinc-700">
      {/* floor */}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-zinc-500/60" />
      {/* racking */}
      <div className="absolute inset-y-6 left-1/4 w-1 bg-zinc-800/40" />
      <div className="absolute inset-y-6 left-3/4 w-1 bg-zinc-800/40" />
      <div className="absolute top-1/3 inset-x-8 h-1 bg-zinc-800/40" />
      {/* light haze */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.15),transparent_60%)]" />
    </div>
  );
}

export const demo: Demo = {
  stageWidth: 820,
  knobs: [
    { name: "showList", label: "Detections list", type: "boolean", default: true },
    { name: "height", label: "Height", type: "number", min: 380, max: 700, step: 20, default: 520 },
  ],
  render: (v) => (
    <VisionDetect
      height={v.height as number}
      model="yolo-v9 · warehouse"
      boxes={sampleBoxes}
      showList={v.showList as boolean}
    >
      <WarehouseScene />
    </VisionDetect>
  ),
};
