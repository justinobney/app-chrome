import { useState, type ComponentType } from "react";
import {
  Zap, Sparkles, Filter, ArrowRight, Plus, Check, ChevronDown, MoreHorizontal,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { accentClasses, type ChromeAccent } from "../_shared/accent";
import { personStyle, type PersonColor } from "../_shared/people";

/**
 * Automation flow — the Zapier / Make / n8n shape: a vertical stack of steps
 * connected top to bottom, a trigger, some actions, and an AI step in the
 * middle.
 *
 * **The bridge between both axes.** A non-dev wiring AI into their ops is
 * building software *with* AI; the node grammar (`Trigger → Claude → Update
 * record`) is how you *teach* putting AI in the loop without code. Pairs with
 * `skill-file`, which shows the same wiring textually.
 *
 * The AI step is a first-class kind, drawn in the accent with a sparkle, so a
 * slide can point at exactly where the model sits in the pipeline.
 */

export type StepKind = "trigger" | "action" | "ai" | "filter";

export interface FlowStep {
  kind: StepKind;
  /** App/service name, e.g. "Fireflies". Omitted for `ai`/`filter`. */
  app?: string;
  /** App glyph tint. A field, never derived from `app`. */
  appColor?: PersonColor;
  /** Any lucide icon for the app; `ai`/`filter`/`trigger` fall back to their own. */
  Icon?: ComponentType<{ className?: string }>;
  title: string;
  /** Configured-field summary revealed when the step is expanded. */
  detail?: string;
}

export interface AutomationFlowProps {
  name?: string;
  /** The on/off switch. */
  enabled?: boolean;
  steps: FlowStep[];
  /** Show the "+" affordances between and after steps. */
  showAdd?: boolean;
  /** Start with every step expanded. */
  defaultExpanded?: boolean;
  accent?: ChromeAccent;
  height?: number;
  className?: string;
}

const KIND_META: Record<StepKind, { label: string; Icon: typeof Zap }> = {
  trigger: { label: "Trigger", Icon: Zap },
  action: { label: "Action", Icon: ArrowRight },
  ai: { label: "AI step", Icon: Sparkles },
  filter: { label: "Filter", Icon: Filter },
};

export default function AutomationFlow({
  name = "Untitled Zap",
  enabled = true,
  steps,
  showAdd = true,
  defaultExpanded = false,
  accent = "orange",
  height,
  className,
}: AutomationFlowProps) {
  const a = accentClasses(accent);
  const [open, setOpen] = useState<Record<number, boolean>>(
    defaultExpanded ? Object.fromEntries(steps.map((_, i) => [i, true])) : {}
  );

  return (
    <div
      className={cn(
        "flex flex-col rounded-xl border border-border bg-muted/30 overflow-hidden text-foreground",
        className
      )}
      style={height ? { height: `${height}px` } : undefined}
    >
      {/* Top bar */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-card shrink-0">
        <Zap className={cn("w-4 h-4", a.text)} />
        <span className="text-[14px] font-medium">{name}</span>
        <span className="ml-auto flex items-center gap-2.5">
          <span className={cn("text-[12px]", enabled ? a.text : "text-muted-foreground")}>
            {enabled ? "On" : "Off"}
          </span>
          <span
            className={cn(
              "w-9 h-5 rounded-full p-0.5 flex transition-colors",
              enabled ? a.solid : "bg-muted-foreground/30"
            )}
          >
            <span
              className={cn(
                "w-4 h-4 rounded-full bg-white shadow transition-transform",
                enabled && "translate-x-4"
              )}
            />
          </span>
        </span>
      </div>

      {/* Steps */}
      <div className="flex-1 overflow-y-auto p-5 min-h-0">
        <div className="max-w-md mx-auto">
          {steps.map((step, i) => {
            const meta = KIND_META[step.kind];
            const Glyph = step.Icon ?? meta.Icon;
            const isOpen = open[i] ?? false;
            const isAi = step.kind === "ai";
            const appStyle = step.appColor ? personStyle(step.appColor) : null;

            return (
              <div key={i}>
                {/* Connector above (not before the first) */}
                {i > 0 && (
                  <div className="flex flex-col items-center">
                    <span className="w-px h-4 bg-border" />
                    {showAdd && (
                      <span className="w-5 h-5 rounded-full border border-dashed border-border bg-card flex items-center justify-center text-muted-foreground">
                        <Plus className="w-3 h-3" />
                      </span>
                    )}
                    <span className="w-px h-4 bg-border" />
                  </div>
                )}

                {/* Step card */}
                <button
                  type="button"
                  onClick={() => setOpen((p) => ({ ...p, [i]: !p[i] }))}
                  className={cn(
                    "w-full text-left rounded-xl border bg-card px-3.5 py-3 transition-colors",
                    isAi ? cn(a.border, a.wash) : "border-border hover:bg-muted/40"
                  )}
                >
                  <div className="flex items-center gap-3">
                    {/* Glyph */}
                    <span
                      className={cn(
                        "w-9 h-9 rounded-lg flex items-center justify-center shrink-0",
                        isAi
                          ? cn(a.solid, "text-white")
                          : appStyle
                          ? cn(appStyle.soft, appStyle.text)
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      <Glyph className="w-4 h-4" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wide">
                        <span className={cn("font-semibold", isAi ? a.text : "text-muted-foreground")}>
                          {meta.label}
                        </span>
                        {step.app && (
                          <>
                            <span className="text-muted-foreground/40">·</span>
                            <span className="text-muted-foreground">{step.app}</span>
                          </>
                        )}
                      </div>
                      <div className="text-[14px] font-medium truncate">{step.title}</div>
                    </div>

                    <ChevronDown
                      className={cn(
                        "w-4 h-4 text-muted-foreground shrink-0 transition-transform",
                        isOpen && "rotate-180"
                      )}
                    />
                  </div>

                  {isOpen && step.detail && (
                    <div className="mt-3 pt-3 border-t border-border/70 text-[13px] text-muted-foreground leading-relaxed">
                      {step.detail}
                    </div>
                  )}
                </button>
              </div>
            );
          })}

          {/* Add step at the end */}
          {showAdd && (
            <div className="flex flex-col items-center">
              <span className="w-px h-4 bg-border" />
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-dashed border-border bg-card text-[13px] text-muted-foreground">
                <Plus className="w-3.5 h-3.5" />
                Add a step
                <MoreHorizontal className="w-3.5 h-3.5" />
              </span>
            </div>
          )}

          {/* Confirmation footer */}
          {!showAdd && (
            <div className="flex items-center justify-center gap-1.5 mt-4 text-[12px] text-muted-foreground">
              <Check className={cn("w-3.5 h-3.5", a.text)} />
              {steps.length} steps · runs on every trigger
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
