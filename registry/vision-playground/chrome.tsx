import type { ReactNode } from "react";
import { Play, Code2, ImageUp, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { accentClasses, type ChromeAccent } from "../_shared/accent";

/**
 * Vision playground — `ai-playground` for pixels: an image input with a prompt,
 * a model + params rail, and a structured output panel.
 *
 * The axis-2 console for vision. Where `ai-playground` sends messages, this
 * sends an image and a question ("Detect every product and read the price") and
 * gets structured output back. The image goes in as `children`; the output is
 * whatever you pass — often JSON, or you can nest `vision-detect` to show boxes.
 *
 * Light, like `ai-playground`, so the two read as the same tool for two
 * modalities.
 */

export interface VisionParam {
  label: string;
  display: string;
}

export interface VisionPlaygroundProps {
  name?: string;
  model?: string;
  /** The image under analysis. */
  image?: ReactNode;
  /** The instruction. */
  prompt?: string;
  /** The result — JSON string, prose, or a nested component. */
  output?: ReactNode;
  /** Small label over the output, e.g. "Output · JSON". */
  outputLabel?: string;
  params?: VisionParam[];
  running?: boolean;
  showGetCode?: boolean;
  accent?: ChromeAccent;
  height?: number;
  className?: string;
}

export default function VisionPlayground({
  name = "Untitled",
  model = "claude-opus-4-8 · vision",
  image,
  prompt = "",
  output,
  outputLabel = "Output",
  params = [],
  running = false,
  showGetCode = true,
  accent = "orange",
  height = 620,
  className,
}: VisionPlaygroundProps) {
  const a = accentClasses(accent);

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
          <span className={cn("flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-white text-[13px]", a.solid, running && "opacity-60")}>
            <Play className="w-3.5 h-3.5 fill-current" />
            {running ? "Running…" : "Run"}
          </span>
        </span>
      </div>

      <div className="flex flex-1 min-h-0">
        {/* Input: image + prompt */}
        <div className="flex-1 min-w-0 flex flex-col border-r border-border">
          <div className="flex-1 min-h-0 p-4">
            <div className="relative w-full h-full rounded-lg overflow-hidden bg-muted flex items-center justify-center">
              {image ?? (
                <span className="flex flex-col items-center gap-2 text-muted-foreground">
                  <ImageUp className="w-8 h-8" />
                  <span className="text-[13px]">Drop an image</span>
                </span>
              )}
            </div>
          </div>
          <div className="border-t border-border p-4 shrink-0">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
              Prompt
            </div>
            <p className="text-[14px] leading-relaxed">
              {prompt || <span className="text-muted-foreground">Ask about the image…</span>}
            </p>
          </div>
        </div>

        {/* Output + params */}
        <div className="w-80 shrink-0 flex flex-col">
          <div className="flex-1 min-h-0 flex flex-col">
            <div className="px-4 py-2.5 border-b border-border text-[11px] font-semibold uppercase tracking-wider text-muted-foreground shrink-0">
              {outputLabel}
            </div>
            <div className="flex-1 overflow-y-auto p-4 min-h-0 text-[13px] leading-relaxed">
              {output ?? <span className="text-muted-foreground">Run to see output.</span>}
            </div>
          </div>

          {params.length > 0 && (
            <div className="border-t border-border p-4 shrink-0 space-y-2.5">
              {params.map((p) => (
                <div key={p.label} className="flex items-center justify-between text-[13px]">
                  <span className="text-muted-foreground">{p.label}</span>
                  <span className="font-mono tabular-nums">{p.display}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
