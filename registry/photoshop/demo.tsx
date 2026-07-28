import Photoshop, { type PsLayer } from "./chrome";
import type { Demo } from "../_shared/gallery";

/** Nested groups are what make a layers panel read as Photoshop. */
export const sampleLayers: PsLayer[] = [
  { name: "Vanilla Almond Group", kind: "group", depth: 0, expanded: true },
  { name: "Vanilla Almond 2", kind: "group", depth: 1 },
  { name: "Vanilla Almond", kind: "group", depth: 1, expanded: true },
  { name: "KEEP REFRIGERATED", kind: "text", depth: 2 },
  { name: "Folder 1", kind: "group", depth: 2 },
  { name: "VANILLA", kind: "text", depth: 2 },
  { name: "logo-mark", kind: "image", depth: 2 },
  { name: "Vanilla Group", kind: "group", depth: 0, expanded: true },
  { name: "Vanilla 2", kind: "group", depth: 1 },
  { name: "Vanilla", kind: "group", depth: 1 },
  { name: "Brown Sugar Group", kind: "group", depth: 0, expanded: true },
  { name: "BROWN SUGAR 3", kind: "group", depth: 1, selected: true },
  { name: "BROWN SUGAR 2", kind: "group", depth: 1 },
  { name: "BROWN SUGAR", kind: "group", depth: 1 },
  { name: "Salted Honey Group", kind: "group", depth: 0, expanded: true },
  { name: "Salted Honey 2", kind: "group", depth: 1 },
  { name: "Salted Honey", kind: "group", depth: 1, visible: false },
  { name: "Background", kind: "background", depth: 0 },
];

const FLAVOURS = [
  "TOASTED COCONUT", "TOASTED COCONUT", "VANILLA ALMOND",
  "BROWN SUGAR CINNAMON", "VANILLA", "HONEY",
];

/** A label sheet — the kind of artboard that actually lives in a PSD. */
function LabelSheet() {
  return (
    <div className="grid grid-cols-3 gap-3 p-4" style={{ width: 460 }}>
      {FLAVOURS.map((flavour, i) => (
        <div
          key={i}
          className="border border-dashed border-zinc-400 rounded-lg px-3 py-4 flex flex-col items-center text-center"
        >
          <div className="text-[7px] tracking-[0.2em] text-zinc-500">❁ ❁ ❁</div>
          <div className="text-[9px] tracking-[0.18em] mt-1">TWIN MAGNOLIA</div>
          <div className="text-[6px] tracking-[0.3em] text-zinc-500">COFFEE CO.</div>
          <div className="text-[13px] leading-tight font-medium my-4">{flavour}</div>
          <div className="w-full border-t border-zinc-400 mt-auto pt-1 text-[6px] text-zinc-600">
            BOTTLED ON ______
          </div>
          <div className="text-[6px] text-zinc-600">KEEP REFRIGERATED</div>
        </div>
      ))}
    </div>
  );
}

export const demo: Demo = {
  stageWidth: 940,
  knobs: [
    { name: "showToolRail", label: "Tool rail", type: "boolean", default: true },
    { name: "showLayersPanel", label: "Layers panel", type: "boolean", default: true },
    { name: "showRulers", label: "Rulers", type: "boolean", default: true },
    { name: "showOptionsBar", label: "Options bar", type: "boolean", default: true },
    { name: "canvasHeight", label: "Canvas height", type: "number", min: 260, max: 620, step: 20, default: 440 },
  ],
  render: (v) => (
    <Photoshop
      documentName="Twin-Mag-Vertical-Flavours.psd"
      layers={sampleLayers}
      zoom="56.21%"
      dimensions="3300 × 2550"
      showToolRail={v.showToolRail as boolean}
      showLayersPanel={v.showLayersPanel as boolean}
      showRulers={v.showRulers as boolean}
      showOptionsBar={v.showOptionsBar as boolean}
      canvasHeight={v.canvasHeight as number}
    >
      <LabelSheet />
    </Photoshop>
  ),
};
