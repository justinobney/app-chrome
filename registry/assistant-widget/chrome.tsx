import { useState, type ReactNode } from "react";
import { Sparkles, X, ArrowUp, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { accentClasses, type ChromeAccent } from "../_shared/accent";

/**
 * In-product AI assistant — the chat bubble bottom-right of a SaaS app, or the
 * inline "Ask AI" panel. **This is AI built *into* software**, the thing an
 * axis-2 student ships, as the end user meets it.
 *
 * `claude-desktop` is a standalone AI app; this is AI as a *feature* inside
 * someone else's product. Different slide, different point. Drop it over a faint
 * app backdrop (or inside `browser-window`) and it reads as "the assistant we
 * added", not "an AI product".
 *
 * The messages are yours; the shell (launcher, panel, suggestions, composer,
 * the "AI can make mistakes" footnote) is the recognisable part.
 */

export type WidgetRole = "user" | "assistant";

export interface WidgetMessage {
  role: WidgetRole;
  text: string;
  /** Assistant only — small source/citation chips under the message. */
  sources?: string[];
  /** Assistant only — an inline action button, e.g. "Draft the reply". */
  action?: string;
}

export interface AssistantWidgetProps {
  /** Panel header, e.g. "Helpdesk Assistant". */
  title?: string;
  /** Sub-label under the title. */
  subtitle?: string;
  messages?: WidgetMessage[];
  /** Prompt chips above the composer. */
  suggestions?: string[];
  placeholder?: string;
  /** Footnote under the composer. */
  disclaimer?: string;
  /** Streaming caret on the last assistant message. */
  streaming?: boolean;

  /** Start open. When closed only the launcher bubble shows. */
  defaultOpen?: boolean;
  /** Optional faint app behind the widget, to sell "inside a product". */
  backdrop?: ReactNode;
  /** Corner to anchor to. */
  side?: "right" | "left";
  accent?: ChromeAccent;
  /** Panel height in px. */
  height?: number;
  className?: string;
}

export default function AssistantWidget({
  title = "Assistant",
  subtitle,
  messages = [],
  suggestions = [],
  placeholder = "Ask anything…",
  disclaimer = "AI can make mistakes. Check important info.",
  streaming = false,
  defaultOpen = true,
  backdrop,
  side = "right",
  accent = "purple",
  height = 520,
  className,
}: AssistantWidgetProps) {
  const a = accentClasses(accent);
  const [open, setOpen] = useState(defaultOpen);
  const anchor = side === "right" ? "right-5" : "left-5";

  const lastAssistant = messages.map((m) => m.role).lastIndexOf("assistant");

  return (
    <div
      className={cn("relative rounded-xl overflow-hidden bg-muted/40 border border-border", className)}
      style={{ height: `${height + 96}px` }}
    >
      {/* Backdrop — the product the assistant lives in */}
      <div className="absolute inset-0">{backdrop}</div>

      {/* Panel */}
      {open && (
        <div
          className={cn(
            "absolute bottom-20 w-[360px] max-w-[calc(100%-2.5rem)] flex flex-col rounded-2xl border border-border bg-card shadow-2xl overflow-hidden",
            anchor
          )}
          style={{ height: `${height}px` }}
        >
          {/* Header */}
          <div className="flex items-center gap-2.5 px-4 py-3 border-b border-border shrink-0">
            <span className={cn("w-7 h-7 rounded-lg flex items-center justify-center text-white shrink-0", a.solid)}>
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="min-w-0">
              <span className="block text-[13px] font-semibold truncate">{title}</span>
              {subtitle && (
                <span className="block text-[11px] text-muted-foreground truncate">{subtitle}</span>
              )}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="ml-auto text-muted-foreground hover:text-foreground shrink-0"
              aria-label="Close"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 min-h-0">
            {messages.map((m, i) =>
              m.role === "user" ? (
                <div key={i} className="flex justify-end">
                  <span className={cn("max-w-[85%] rounded-2xl rounded-br-md px-3 py-2 text-[13px] leading-relaxed text-white", a.solid)}>
                    {m.text}
                  </span>
                </div>
              ) : (
                <div key={i} className="flex flex-col gap-1.5">
                  <div className="flex gap-2">
                    <span className={cn("w-6 h-6 rounded-lg flex items-center justify-center text-white shrink-0", a.solid)}>
                      <Sparkles className="w-3.5 h-3.5" />
                    </span>
                    <div className="rounded-2xl rounded-tl-md bg-muted px-3 py-2 text-[13px] leading-relaxed">
                      {m.text}
                      {streaming && i === lastAssistant && (
                        <span className="inline-block w-1.5 h-3.5 ml-0.5 -mb-0.5 bg-foreground/60 animate-pulse" />
                      )}
                    </div>
                  </div>
                  {(m.sources?.length || m.action) && (
                    <div className="flex flex-wrap items-center gap-1.5 pl-8">
                      {m.sources?.map((s) => (
                        <span key={s} className="px-1.5 py-0.5 rounded bg-muted text-[11px] text-muted-foreground">
                          {s}
                        </span>
                      ))}
                      {m.action && (
                        <span className={cn("px-2 py-1 rounded-md text-[12px] font-medium border", a.border, a.text)}>
                          {m.action}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              )
            )}
          </div>

          {/* Suggestions + composer */}
          <div className="shrink-0 border-t border-border p-3 space-y-2">
            {suggestions.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {suggestions.map((s) => (
                  <span key={s} className="px-2.5 py-1 rounded-full border border-border text-[12px] text-muted-foreground">
                    {s}
                  </span>
                ))}
              </div>
            )}
            <div className="flex items-center gap-2 rounded-xl border border-border px-3 py-2">
              <span className="flex-1 text-[13px] text-muted-foreground">{placeholder}</span>
              <span className={cn("w-7 h-7 rounded-lg flex items-center justify-center text-white shrink-0", a.solid)}>
                <ArrowUp className="w-4 h-4" />
              </span>
            </div>
            <p className="text-[10px] text-muted-foreground/70 text-center">{disclaimer}</p>
          </div>
        </div>
      )}

      {/* Launcher */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "absolute bottom-5 w-14 h-14 rounded-full flex items-center justify-center text-white shadow-xl transition-transform hover:scale-105",
          a.solid,
          anchor
        )}
        aria-label={open ? "Close assistant" : "Open assistant"}
      >
        {open ? <X className="w-6 h-6" /> : <Sparkles className="w-6 h-6" />}
      </button>
    </div>
  );
}
