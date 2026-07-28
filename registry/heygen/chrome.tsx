import { useMemo, type ReactNode } from "react";
import {
  Play, Sparkles, ChevronDown, Plus, User, Volume2, Type, Download,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { personStyle, initialsOf, type PersonColor } from "../_shared/people";
/**
 * AI avatar video generator — the HeyGen / Synthesia shape: a video canvas with
 * a presenter, a script, avatar/voice selectors, and a scene strip.
 *
 * **Axis-2 generative video.** The tool that turns a script into a talking-head
 * video — a product update, an onboarding clip, a personalised outreach video —
 * without a camera. Pairs with `elevenlabs` (the voice) and `media-player` (the
 * audio-only cousin).
 *
 * The presenter is a CSS portrait (initials on a gradient), so there's no image
 * to ship; a real avatar goes in via `presenter`.
 */

export interface Scene {
  label: string;
  /** Seconds; drawn as the clip width on the strip. */
  seconds: number;
  active?: boolean;
}

export interface HeyGenProps {
  projectTitle?: string;
  /** The line the avatar is speaking. */
  script: string;
  avatarName?: string;
  avatarColor?: PersonColor;
  /** Custom presenter node — overrides the CSS portrait. */
  presenter?: ReactNode;
  voiceName?: string;
  /** Aspect of the canvas. */
  aspect?: "16:9" | "9:16" | "1:1";
  scenes?: Scene[];
  duration?: string;
  generating?: boolean;
  height?: number;
  className?: string;
}

const ASPECT: Record<string, string> = {
  "16:9": "aspect-video",
  "9:16": "aspect-[9/16]",
  "1:1": "aspect-square",
};

export default function HeyGen({
  projectTitle = "Untitled video",
  script,
  avatarName = "Presenter",
  avatarColor = "blue",
  presenter,
  voiceName = "Voice",
  aspect = "16:9",
  scenes = [],
  duration = "0:30",
  generating = false,
  height = 620,
  className,
}: HeyGenProps) {
  const s = personStyle(avatarColor);
  const totalSeconds = useMemo(
    () => scenes.reduce((n, sc) => n + sc.seconds, 0) || 1,
    [scenes]
  );

  return (
    <div
      className={cn(
        "flex flex-col rounded-xl border border-border bg-card overflow-hidden text-foreground",
        className
      )}
      style={{ height: `${height}px` }}
    >
      {/* Top bar */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-border shrink-0">
        <span className="w-6 h-6 rounded-md bg-violet-500 flex items-center justify-center text-white">
          <Sparkles className="w-3.5 h-3.5" />
        </span>
        <span className="text-[14px] font-medium">{projectTitle}</span>
        <span className="ml-auto flex items-center gap-2">
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-[13px]">
            <Download className="w-3.5 h-3.5" />
            Export
          </span>
          <span
            className={cn(
              "flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-violet-500 text-white text-[13px]",
              generating && "opacity-60"
            )}
          >
            <Sparkles className="w-3.5 h-3.5" />
            {generating ? "Generating…" : "Generate"}
          </span>
        </span>
      </div>

      <div className="flex flex-1 min-h-0">
        {/* Stage */}
        <div className="flex-1 min-w-0 flex flex-col p-5">
          <div className="flex-1 min-h-0 flex items-center justify-center">
            <div className={cn("relative rounded-xl overflow-hidden bg-gradient-to-br from-zinc-800 to-zinc-900 max-h-full", ASPECT[aspect])} style={{ maxWidth: "100%" }}>
              {/* Presenter */}
              <div className="absolute inset-0 flex items-center justify-center">
                {presenter ?? (
                  <div className={cn("w-24 h-24 rounded-full flex items-center justify-center text-3xl font-semibold text-white", s.solid)}>
                    {initialsOf(avatarName)}
                  </div>
                )}
              </div>

              {/* Caption */}
              <div className="absolute inset-x-0 bottom-0 p-4">
                <div className="rounded-lg bg-black/55 px-3 py-2 text-white text-[13px] leading-snug text-center">
                  {script}
                </div>
              </div>

              {/* Play affordance */}
              <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-black/40 px-2 py-1 text-white text-[11px]">
                <Play className="w-3 h-3 fill-current" />
                {duration}
              </div>
            </div>
          </div>

          {/* Scene strip */}
          {scenes.length > 0 && (
            <div className="mt-4 shrink-0">
              <div className="flex items-center gap-2">
                {scenes.map((sc, i) => (
                  <div
                    key={i}
                    className={cn(
                      "h-12 rounded-md border flex items-center px-2 text-[11px] truncate",
                      sc.active ? "border-violet-500 bg-violet-500/10 text-violet-600 dark:text-violet-300" : "border-border bg-muted/40 text-muted-foreground"
                    )}
                    style={{ width: `${(sc.seconds / totalSeconds) * 100}%`, minWidth: "48px" }}
                  >
                    {sc.label}
                  </div>
                ))}
                <span className="w-10 h-12 rounded-md border border-dashed border-border flex items-center justify-center text-muted-foreground shrink-0">
                  <Plus className="w-4 h-4" />
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="w-60 shrink-0 border-l border-border overflow-y-auto p-4 space-y-4">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">
              Avatar
            </div>
            <div className="flex items-center gap-2.5 rounded-lg border border-border p-2.5">
              <span className={cn("w-8 h-8 rounded-full flex items-center justify-center text-white text-[11px] font-semibold shrink-0", s.solid)}>
                {initialsOf(avatarName)}
              </span>
              <span className="text-[13px] flex-1 truncate">{avatarName}</span>
              <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
            </div>
          </div>

          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">
              Voice
            </div>
            <div className="flex items-center gap-2.5 rounded-lg border border-border p-2.5">
              <Volume2 className="w-4 h-4 text-muted-foreground shrink-0" />
              <span className="text-[13px] flex-1 truncate">{voiceName}</span>
              <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
            </div>
          </div>

          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">
              Format
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(["16:9", "9:16", "1:1"] as const).map((r) => (
                <span
                  key={r}
                  className={cn(
                    "py-1.5 rounded-lg border text-[12px] text-center",
                    r === aspect ? "border-violet-500 text-violet-600 dark:text-violet-300" : "border-border text-muted-foreground"
                  )}
                >
                  {r}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 text-[12px] text-muted-foreground pt-1">
            <Type className="w-3.5 h-3.5" />
            {script.length} characters of script
          </div>
          <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
            <User className="w-3.5 h-3.5" />
            1 avatar · {scenes.length || 1} {scenes.length === 1 ? "scene" : "scenes"}
          </div>
        </div>
      </div>
    </div>
  );
}
