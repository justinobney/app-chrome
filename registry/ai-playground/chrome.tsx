import { Play, Code2, ChevronDown, Plus, Sliders } from "lucide-react";
import { cn } from "@/lib/utils";
import { accentClasses, type ChromeAccent } from "../_shared/accent";

/**
 * Model playground / console — the Anthropic Console / OpenAI Playground shape:
 * a system prompt, message turns, and a parameters rail with Run and Get code.
 *
 * **The canonical axis-2 surface.** This is where a feature exists before it is
 * in the product — you cannot teach "building AI into software" without the
 * primitive people actually start from. Pairs with `code-editor`: playground →
 * shipped code, which is what the "Get code" button is promising.
 *
 * Deliberately simplified: no tool-use editor, no vision attachments, no run
 * history, no token meter — none of it is legible at slide distance.
 */

export type PlaygroundRole = "system" | "user" | "assistant";

export interface Turn {
  role: "user" | "assistant";
  text: string;
}

export interface Param {
  label: string;
  /** 0–1 for a slider-style row; omit for a plain value. */
  value?: number;
  /** Shown on the right, e.g. "0.7" or "1024". */
  display: string;
}

export interface AiPlaygroundProps {
  /** Top-bar preset name, e.g. "Untitled draft". */
  name?: string;
  model?: string;
  system?: string;
  turns?: Turn[];
  params?: Param[];
  /** Caret on the last assistant turn — mid-generation. */
  streaming?: boolean;
  /** Button reads "Running…" and dims. */
  running?: boolean;
  showGetCode?: boolean;
  accent?: ChromeAccent;
  height?: number;
  className?: string;
}

export default function AiPlayground({
  name = "Untitled",
  model = "claude-opus-4-8",
  system = "",
  turns = [],
  params = [],
  streaming = false,
  running = false,
  showGetCode = true,
  accent = "orange",
  height = 620,
  className,
}: AiPlaygroundProps) {
  const a = accentClasses(accent);
  const lastAssistant = turns.map((t) => t.role).lastIndexOf("assistant");

  return (
    <div
      className={cn(
        "flex flex-col rounded-xl border border-border bg-card overflow-hidden text-foreground",
        className
      )}
      style={{ height: `${height}px` }}
    >
      {/* Top bar */}
      <div className="flex items-center gap-3 px-4 py-2.5 border-b border-border shrink-0">
        <span className="text-[13px] font-medium">{name}</span>
        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-border text-[12px] font-mono">
          {model}
          <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
        </span>
        <span className="ml-auto flex items-center gap-2">
          {showGetCode && (
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-[13px]">
              <Code2 className="w-3.5 h-3.5" />
              Get code
            </span>
          )}
          <span
            className={cn(
              "flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[13px] text-white",
              a.solid,
              running && "opacity-60"
            )}
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            {running ? "Running…" : "Run"}
          </span>
        </span>
      </div>

      <div className="flex flex-1 min-h-0">
        {/* Conversation column */}
        <div className="flex-1 min-w-0 flex flex-col border-r border-border">
          {/* System prompt */}
          <div className="border-b border-border p-4 shrink-0">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">
              System
            </div>
            <p className="text-[13px] leading-relaxed text-foreground/90 whitespace-pre-wrap">
              {system || <span className="text-muted-foreground">Describe the assistant's role…</span>}
            </p>
          </div>

          {/* Turns */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
            {turns.map((t, i) => (
              <div key={i}>
                <div className={cn("text-[11px] font-semibold uppercase tracking-wider mb-1", t.role === "assistant" ? a.text : "text-muted-foreground")}>
                  {t.role}
                </div>
                <p className="text-[14px] leading-relaxed whitespace-pre-wrap">
                  {t.text}
                  {streaming && i === lastAssistant && (
                    <span className="inline-block w-1.5 h-4 ml-0.5 -mb-0.5 bg-foreground/60 animate-pulse" />
                  )}
                </p>
              </div>
            ))}

            <div className="flex items-center gap-1.5 text-[13px] text-muted-foreground pt-1">
              <Plus className="w-3.5 h-3.5" />
              Add message
            </div>
          </div>
        </div>

        {/* Parameters rail */}
        <div className="w-64 shrink-0 overflow-y-auto p-4">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-4">
            <Sliders className="w-3.5 h-3.5" />
            Parameters
          </div>
          <div className="space-y-4">
            {params.map((p) => (
              <div key={p.label}>
                <div className="flex items-center justify-between text-[13px] mb-1.5">
                  <span className="text-muted-foreground">{p.label}</span>
                  <span className="font-mono tabular-nums">{p.display}</span>
                </div>
                {p.value !== undefined && (
                  <div className="h-1 rounded-full bg-muted overflow-hidden">
                    <div
                      className={cn("h-full rounded-full", a.solid)}
                      style={{ width: `${Math.max(0, Math.min(1, p.value)) * 100}%` }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
