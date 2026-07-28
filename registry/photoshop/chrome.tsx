import { useState, type ReactNode } from "react";
import {
  MousePointer2, Square, Lasso, Wand2, Crop, Pipette, Brush, Stamp, Eraser,
  Droplet, Search, Type, PenTool, Minus, Hand, Move,
  Eye, EyeOff, ChevronRight, ChevronDown, Folder, Image as ImageIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Simplified Photoshop: menu bar, options bar, tool rail, document tab, rulers,
 * dark canvas, and a Layers panel.
 *
 * "Simplified" means the tool rail is representative rather than complete — the
 * Layers panel is where the fidelity goes, because nested groups with eye
 * toggles and thumbnails are what makes a screenshot read as Photoshop. Nobody
 * counts the tools.
 *
 * Always dark in both themes; Photoshop's light UI is vanishingly rare.
 */

export type LayerKind = "group" | "text" | "image" | "shape" | "background";

export interface PsLayer {
  name: string;
  kind?: LayerKind;
  /** Indent level inside groups. */
  depth?: number;
  /** Eye toggle state. Defaults to visible. */
  visible?: boolean;
  /** Groups only: caret direction. Purely visual — nothing collapses. */
  expanded?: boolean;
  selected?: boolean;
}

export interface PhotoshopProps {
  /** Document tab label. */
  documentName: string;
  layers: PsLayer[];
  /** Status-bar zoom, e.g. "56.21%". */
  zoom?: string;
  /** Status-bar dimensions, e.g. "3300 × 2550". */
  dimensions?: string;
  blendMode?: string;
  opacity?: string;
  fill?: string;
  showToolRail?: boolean;
  showRulers?: boolean;
  showLayersPanel?: boolean;
  showMenuBar?: boolean;
  showOptionsBar?: boolean;
  /** Canvas viewport height in px. */
  canvasHeight?: number;
  /** The artboard. Rendered on a white sheet centred in the dark canvas. */
  children?: ReactNode;
  className?: string;
}

const MENUS = ["File", "Edit", "Image", "Layer", "Select", "Filter", "View", "Window"];

const TOOLS = [
  MousePointer2, Square, Lasso, Wand2, Crop, Pipette, Brush, Stamp,
  Eraser, Droplet, Search, Type, PenTool, Minus, Hand, Move,
];

const LAYER_ICON: Record<LayerKind, { Icon: typeof Folder; className: string } | null> = {
  group: { Icon: Folder, className: "text-zinc-400" },
  text: null, // rendered as a "T" chip
  image: { Icon: ImageIcon, className: "text-zinc-400" },
  shape: { Icon: Square, className: "text-zinc-400" },
  background: null, // rendered as a white chip
};

export default function Photoshop({
  documentName,
  layers,
  zoom = "100%",
  dimensions,
  blendMode = "Pass Through",
  opacity = "100%",
  fill = "100%",
  showToolRail = true,
  showRulers = true,
  showLayersPanel = true,
  showMenuBar = true,
  showOptionsBar = true,
  canvasHeight = 460,
  children,
  className,
}: PhotoshopProps) {
  /** Eye toggles are the one thing worth making live — see CONTRACT.md. */
  const [hidden, setHidden] = useState<Set<number>>(
    () => new Set(layers.map((l, i) => (l.visible === false ? i : -1)).filter((i) => i >= 0))
  );

  const toggle = (i: number) =>
    setHidden((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div
      className={cn(
        "bg-zinc-800 text-zinc-300 rounded-lg overflow-hidden border border-zinc-700 shadow-xl text-[13px]",
        className
      )}
    >
      {/* Menu bar */}
      {showMenuBar && (
        <div className="flex items-center gap-4 px-3 py-1.5 bg-zinc-900 border-b border-zinc-700">
          {MENUS.map((menu) => (
            <span key={menu} className="text-zinc-300 hover:text-white cursor-default">
              {menu}
            </span>
          ))}
        </div>
      )}

      {/* Options bar */}
      {showOptionsBar && (
        <div className="flex items-center gap-3 px-3 py-1.5 bg-zinc-800 border-b border-zinc-700 text-xs">
          <MousePointer2 className="w-4 h-4 shrink-0" />
          <label className="flex items-center gap-1.5 shrink-0">
            <span className="w-3 h-3 rounded-[2px] bg-blue-500 flex items-center justify-center text-[8px] text-white">
              ✓
            </span>
            Auto-Select
          </label>
          <span className="px-2 py-0.5 rounded border border-zinc-600 bg-zinc-700 shrink-0">
            Layer ⌄
          </span>
          <label className="flex items-center gap-1.5 shrink-0">
            <span className="w-3 h-3 rounded-[2px] border border-zinc-500" />
            Transform controls
          </label>
        </div>
      )}

      <div className="flex">
        {/* Tool rail */}
        {showToolRail && (
          <div className="w-9 shrink-0 bg-zinc-900 border-r border-zinc-700 py-2 flex flex-col items-center gap-2.5">
            {TOOLS.map((Tool, i) => (
              <Tool
                key={i}
                className={cn(
                  "w-4 h-4",
                  i === 0 ? "text-white" : "text-zinc-400"
                )}
              />
            ))}
            <div className="mt-2 relative w-6 h-6 shrink-0">
              <span className="absolute top-0 left-0 w-4 h-4 bg-white border border-zinc-600" />
              <span className="absolute bottom-0 right-0 w-4 h-4 bg-zinc-900 border border-zinc-600" />
            </div>
          </div>
        )}

        {/* Document area */}
        <div className="flex-1 min-w-0">
          {/* Document tab */}
          <div className="flex bg-zinc-900 border-b border-zinc-700">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-800 border-r border-zinc-700 text-xs">
              <span className="truncate max-w-[220px]">{documentName}</span>
              <span className="text-zinc-500">×</span>
            </div>
          </div>

          {/* Ruler */}
          {showRulers && (
            <div className="flex bg-zinc-800 border-b border-zinc-700">
              <div className="w-5 shrink-0 border-r border-zinc-700" />
              <div className="flex-1 flex items-end h-5 overflow-hidden">
                {Array.from({ length: 12 }, (_, i) => (
                  <div
                    key={i}
                    className="flex-1 border-l border-zinc-600 text-[9px] text-zinc-500 pl-1 leading-none pb-1"
                  >
                    {i}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Canvas */}
          <div className="flex" style={{ height: `${canvasHeight}px` }}>
            {showRulers && (
              <div className="w-5 shrink-0 bg-zinc-800 border-r border-zinc-700 flex flex-col">
                {Array.from({ length: 10 }, (_, i) => (
                  <div
                    key={i}
                    className="flex-1 border-t border-zinc-600 text-[9px] text-zinc-500 text-center leading-none pt-0.5"
                  >
                    {i}
                  </div>
                ))}
              </div>
            )}
            <div className="flex-1 min-w-0 bg-zinc-900 overflow-auto p-6 flex items-start justify-center">
              <div className="bg-white text-zinc-900 shadow-lg min-w-[240px]">
                {children}
              </div>
            </div>
          </div>

          {/* Status bar */}
          <div className="flex items-center gap-3 px-2 py-1 bg-zinc-800 border-t border-zinc-700 text-[11px] text-zinc-400">
            <span>{zoom}</span>
            {dimensions && <span>{dimensions}</span>}
          </div>
        </div>

        {/* Layers panel */}
        {showLayersPanel && (
          <div className="w-60 shrink-0 bg-zinc-800 border-l border-zinc-700 flex flex-col">
            <div className="flex items-center gap-3 px-3 py-1.5 border-b border-zinc-700 text-xs">
              <span className="text-white border-b-2 border-blue-500 pb-1">Layers</span>
              <span className="text-zinc-400">Channels</span>
              <span className="text-zinc-400">Paths</span>
            </div>

            <div className="px-2 py-1.5 border-b border-zinc-700 space-y-1 text-[11px]">
              <div className="flex items-center gap-2">
                <span className="px-1.5 py-0.5 rounded border border-zinc-600 bg-zinc-700 truncate">
                  {blendMode} ⌄
                </span>
                <span className="text-zinc-400 shrink-0">Opacity:</span>
                <span className="px-1 border border-zinc-600 bg-zinc-700 shrink-0">
                  {opacity}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-zinc-400">Lock:</span>
                <span className="text-zinc-500">▨ ✎ ✥ 🔒</span>
                <span className="text-zinc-400 ml-auto shrink-0">Fill:</span>
                <span className="px-1 border border-zinc-600 bg-zinc-700 shrink-0">
                  {fill}
                </span>
              </div>
            </div>

            <div className="flex-1 overflow-auto">
              {layers.map((layer, i) => {
                const kind = layer.kind ?? "image";
                const icon = LAYER_ICON[kind];
                const isHidden = hidden.has(i);

                return (
                  <div
                    key={i}
                    className={cn(
                      "flex items-center gap-1.5 px-2 py-1 border-b border-zinc-700/50 text-xs",
                      layer.selected && "bg-zinc-700"
                    )}
                    style={{ paddingLeft: `${(layer.depth ?? 0) * 12 + 8}px` }}
                  >
                    <button
                      type="button"
                      onClick={() => toggle(i)}
                      aria-label={isHidden ? "Show layer" : "Hide layer"}
                      className="shrink-0 text-zinc-400 hover:text-white"
                    >
                      {isHidden ? (
                        <EyeOff className="w-3.5 h-3.5" />
                      ) : (
                        <Eye className="w-3.5 h-3.5" />
                      )}
                    </button>

                    {kind === "group" ? (
                      layer.expanded ? (
                        <ChevronDown className="w-3 h-3 shrink-0 text-zinc-400" />
                      ) : (
                        <ChevronRight className="w-3 h-3 shrink-0 text-zinc-400" />
                      )
                    ) : (
                      <span className="w-3 shrink-0" />
                    )}

                    {/* Thumbnail */}
                    {kind === "text" ? (
                      <span className="w-5 h-5 shrink-0 bg-white text-zinc-900 flex items-center justify-center text-[11px] font-serif font-bold">
                        T
                      </span>
                    ) : kind === "background" ? (
                      <span className="w-5 h-5 shrink-0 bg-white border border-zinc-600" />
                    ) : icon ? (
                      <icon.Icon className={cn("w-4 h-4 shrink-0", icon.className)} />
                    ) : null}

                    <span
                      className={cn(
                        "truncate",
                        isHidden ? "text-zinc-500" : "text-zinc-200"
                      )}
                    >
                      {layer.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
