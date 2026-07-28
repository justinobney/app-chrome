import { useState, type ReactNode } from "react";
import { ScanLine, Check, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { accentClasses, type ChromeAccent } from "../_shared/accent";

/**
 * Document extraction — a scanned doc on the left with highlighted regions, the
 * fields those regions became on the right, and a "create record" action.
 *
 * **The same extraction story as `ai-playground`, but visual** — and it closes
 * a pipeline you already have: `phone-frame` (snap a business card) →
 * `doc-extract` → `crm-record`. The image goes in as `children`; the regions
 * and fields are explicit data.
 *
 * Hovering a field lifts its region on the document and vice-versa — the
 * `skill-file` cross-highlight, so "where did this value come from?" is one
 * gesture. Region ids link the two sides.
 */

export interface DocRegion {
  /** Links to a field's `region`. */
  id: string;
  /** All 0–100, percentage of the document box. */
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface ExtractField {
  label: string;
  value: string;
  /** 0–1; shown when present. */
  confidence?: number;
  /** Region id this value was read from. */
  region?: string;
  mono?: boolean;
}

export interface DocExtractProps {
  /** The document image — an <img> or a CSS render. */
  children?: ReactNode;
  regions?: DocRegion[];
  fields?: ExtractField[];
  /** Top-left label, e.g. "business-card.jpg". */
  docLabel?: string;
  /** Right-hand header, e.g. "Extracted fields". */
  fieldsLabel?: string;
  /** Action button under the fields. Pass null to hide. */
  action?: string | null;
  accent?: ChromeAccent;
  height?: number;
  className?: string;
}

export default function DocExtract({
  children,
  regions = [],
  fields = [],
  docLabel = "document",
  fieldsLabel = "Extracted fields",
  action = "Create record",
  accent = "emerald",
  height = 520,
  className,
}: DocExtractProps) {
  const a = accentClasses(accent);
  const [active, setActive] = useState<string | null>(null);

  return (
    <div
      className={cn(
        "flex rounded-xl border border-border bg-card overflow-hidden text-foreground",
        className
      )}
      style={{ height: `${height}px` }}
    >
      {/* Document */}
      <div className="flex-1 min-w-0 flex flex-col border-r border-border">
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border shrink-0">
          <ScanLine className={cn("w-4 h-4", a.text)} />
          <span className="text-[13px] font-mono truncate">{docLabel}</span>
        </div>
        <div className="flex-1 min-h-0 p-5 flex items-center justify-center bg-muted/40">
          <div className="relative w-full max-w-sm aspect-[1.6] rounded-lg overflow-hidden shadow-lg">
            {/* Document layer */}
            <div className="absolute inset-0">{children}</div>

            {/* Regions */}
            {regions.map((r) => {
              const on = active === r.id;
              return (
                <div
                  key={r.id}
                  onMouseEnter={() => setActive(r.id)}
                  onMouseLeave={() => setActive(null)}
                  className={cn(
                    "absolute rounded-sm border-2 transition-all duration-150 cursor-pointer",
                    on ? cn(a.border, "shadow-md") : "border-transparent"
                  )}
                  style={{
                    left: `${r.x}%`,
                    top: `${r.y}%`,
                    width: `${r.w}%`,
                    height: `${r.h}%`,
                    background: on ? "rgba(16,185,129,0.14)" : "rgba(16,185,129,0.06)",
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Fields */}
      <div className="w-72 shrink-0 flex flex-col">
        <div className="px-4 py-2.5 border-b border-border text-[11px] font-semibold uppercase tracking-wider text-muted-foreground shrink-0">
          {fieldsLabel}
        </div>
        <div className="flex-1 overflow-y-auto p-3 space-y-1 min-h-0">
          {fields.map((f, i) => {
            const on = f.region != null && active === f.region;
            return (
              <div
                key={i}
                onMouseEnter={() => f.region && setActive(f.region)}
                onMouseLeave={() => setActive(null)}
                className={cn(
                  "rounded-lg px-2.5 py-2 transition-colors",
                  f.region && "cursor-pointer",
                  on ? a.wash : "hover:bg-muted/50"
                )}
              >
                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-muted-foreground flex-1 truncate">{f.label}</span>
                  {f.confidence !== undefined && (
                    <span className={cn("text-[10px] tabular-nums", f.confidence >= 0.9 ? a.text : "text-muted-foreground")}>
                      {Math.round(f.confidence * 100)}%
                    </span>
                  )}
                </div>
                <div className={cn("text-[14px] mt-0.5", f.mono && "font-mono text-[13px]")}>
                  {f.value}
                </div>
              </div>
            );
          })}
        </div>

        {action && (
          <div className="p-3 border-t border-border shrink-0">
            <button
              type="button"
              className={cn("w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-white text-[13px] font-medium", a.solid)}
            >
              <Check className="w-4 h-4" />
              {action}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
