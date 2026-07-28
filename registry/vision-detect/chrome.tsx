import { useState, type ReactNode } from "react";
import { ScanEye } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Object-detection viewer — the canonical "the AI *sees*" image: a photo with
 * labelled bounding boxes and a detections list beside it.
 *
 * The image goes in as `children` (like `photoshop` takes its artboard), so the
 * component never has to ship one. Boxes are **explicit data** — position,
 * label, confidence, class colour — never derived from the image.
 *
 * Hovering a box highlights its list row and vice-versa, the same
 * cross-highlight as `skill-file`: it answers "which detection is that box?" in
 * one gesture, which is the whole reason to put detections on a slide.
 */

export type BoxColor = "emerald" | "blue" | "amber" | "rose" | "violet" | "cyan";

export interface DetectionBox {
  label: string;
  /** 0–1. */
  confidence: number;
  /** All 0–100, as a percentage of the image box. */
  x: number;
  y: number;
  w: number;
  h: number;
  color?: BoxColor;
}

export interface VisionDetectProps {
  /** The image layer — an <img>, a CSS scene, anything. */
  children?: ReactNode;
  boxes: DetectionBox[];
  model?: string;
  /** Right-hand list header. */
  listLabel?: string;
  showList?: boolean;
  height?: number;
  className?: string;
}

/** Static class sets — the scanner can't see `border-${color}-400`. */
const BOX: Record<BoxColor, { border: string; bg: string; text: string; dot: string; bar: string }> = {
  emerald: { border: "border-emerald-400", bg: "bg-emerald-400", text: "text-emerald-300", dot: "bg-emerald-400", bar: "bg-emerald-400" },
  blue: { border: "border-blue-400", bg: "bg-blue-400", text: "text-blue-300", dot: "bg-blue-400", bar: "bg-blue-400" },
  amber: { border: "border-amber-400", bg: "bg-amber-400", text: "text-amber-300", dot: "bg-amber-400", bar: "bg-amber-400" },
  rose: { border: "border-rose-400", bg: "bg-rose-400", text: "text-rose-300", dot: "bg-rose-400", bar: "bg-rose-400" },
  violet: { border: "border-violet-400", bg: "bg-violet-400", text: "text-violet-300", dot: "bg-violet-400", bar: "bg-violet-400" },
  cyan: { border: "border-cyan-400", bg: "bg-cyan-400", text: "text-cyan-300", dot: "bg-cyan-400", bar: "bg-cyan-400" },
};

export default function VisionDetect({
  children,
  boxes,
  model = "vision-model",
  listLabel = "Detections",
  showList = true,
  height = 520,
  className,
}: VisionDetectProps) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div
      className={cn(
        "flex rounded-xl border border-zinc-800 bg-zinc-950 overflow-hidden text-zinc-100",
        className
      )}
      style={{ height: `${height}px` }}
    >
      {/* Image + overlay */}
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-zinc-800 shrink-0">
          <ScanEye className="w-4 h-4 text-zinc-400" />
          <span className="text-[13px] font-mono">{model}</span>
          <span className="ml-auto text-[12px] text-zinc-500">{boxes.length} objects</span>
        </div>

        <div className="flex-1 min-h-0 p-4">
          <div className="relative w-full h-full rounded-lg overflow-hidden bg-zinc-800">
            {/* Image layer */}
            <div className="absolute inset-0">{children}</div>

            {/* Boxes */}
            {boxes.map((b, i) => {
              const c = BOX[b.color ?? "emerald"];
              const on = active === i;
              return (
                <div
                  key={i}
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  className={cn(
                    "absolute border-2 transition-all duration-150 cursor-pointer",
                    c.border,
                    on ? "opacity-100 shadow-lg" : "opacity-80"
                  )}
                  style={{
                    left: `${b.x}%`,
                    top: `${b.y}%`,
                    width: `${b.w}%`,
                    height: `${b.h}%`,
                    background: on ? "rgba(255,255,255,0.06)" : "transparent",
                  }}
                >
                  <span
                    className={cn(
                      "absolute -top-[1px] left-[-2px] -translate-y-full px-1.5 py-0.5 text-[10px] font-medium text-zinc-900 whitespace-nowrap rounded-sm",
                      c.bg
                    )}
                  >
                    {b.label} {Math.round(b.confidence * 100)}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Detections list */}
      {showList && (
        <div className="w-56 shrink-0 border-l border-zinc-800 flex flex-col">
          <div className="px-3 py-2.5 border-b border-zinc-800 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 shrink-0">
            {listLabel}
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1 min-h-0">
            {boxes.map((b, i) => {
              const c = BOX[b.color ?? "emerald"];
              const on = active === i;
              return (
                <div
                  key={i}
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  className={cn(
                    "rounded-lg px-2.5 py-2 cursor-pointer transition-colors",
                    on ? "bg-white/10" : "hover:bg-white/5"
                  )}
                >
                  <div className="flex items-center gap-2">
                    <span className={cn("w-2 h-2 rounded-sm shrink-0", c.dot)} />
                    <span className="text-[13px] flex-1 truncate">{b.label}</span>
                    <span className="text-[12px] text-zinc-400 tabular-nums shrink-0">
                      {Math.round(b.confidence * 100)}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-1 rounded-full bg-zinc-800 overflow-hidden">
                    <div className={cn("h-full rounded-full", c.bar)} style={{ width: `${b.confidence * 100}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
