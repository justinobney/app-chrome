import type { ReactNode } from "react";
import {
  Palette, PanelRight, MessageSquare, ChevronDown, Zap, ThumbsUp, ThumbsDown,
  Plus, AudioLines, Send, RotateCw, Sliders, Play, Pencil, Share2,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Claude Design's canvas view: a chat rail on the left, an artboard canvas on
 * the right.
 *
 * The split *is* the component. A design tool where the conversation and the
 * artwork sit side by side is the thing worth showing — either half alone is
 * just a chat window or just a canvas.
 *
 * Artboards go in as `children`, so the canvas doesn't care what you're
 * designing.
 */

export interface RailBlock {
  /** `quote` = a fenced snippet; `tool` = a collapsible activity row. */
  kind: "text" | "quote" | "tool" | "bullets" | "edited";
  text?: string;
  /** `bullets` only. Supports a leading `**bold**` lead-in per item. */
  items?: string[];
}

export interface ContextNotice {
  title: string;
  body?: string;
  /** Button labels, first is primary. */
  actions?: string[];
}

export interface ClaudeDesignCanvasProps {
  /** Chat rail header. */
  chatTitle: string;
  blocks?: RailBlock[];
  notice?: ContextNotice;
  /** Composer design-system selector label. */
  designSystem?: string;
  placeholder?: string;
  model?: string;
  effort?: string;

  /** Canvas header. */
  canvasTitle: string;
  /** Sub-label under the canvas title, e.g. "3 pages". */
  canvasMeta?: string;
  zoom?: string;
  /** Canvas header buttons after the zoom chip. */
  canvasActions?: string[];
  /**
   * Render the header actions icon-only (labels move to `title` tooltips).
   * On by default: four labelled actions plus a zoom chip, a Share button and
   * an avatar crowds the bar at any realistic canvas width.
   */
  compactActions?: boolean;
  userInitial?: string;

  /** Artboards. */
  children?: ReactNode;
  railWidth?: number;
  height?: number;
  className?: string;
}

/** Known header actions get their real icon; anything else falls back. */
const ACTION_ICON: Record<string, typeof MessageSquare> = {
  Comment: MessageSquare,
  Tweaks: Sliders,
  Present: Play,
  Edit: Pencil,
};

export default function ClaudeDesignCanvas({
  chatTitle,
  blocks = [],
  notice,
  designSystem = "Design System",
  placeholder = "Describe what you want to create…",
  model = "Opus 4.8",
  effort = "Medium",
  canvasTitle,
  canvasMeta,
  zoom = "33%",
  canvasActions = ["Comment", "Tweaks", "Present", "Edit"],
  compactActions = true,
  userInitial = "J",
  children,
  railWidth = 380,
  height = 660,
  className,
}: ClaudeDesignCanvasProps) {
  return (
    <div
      className={cn("flex gap-3 rounded-xl overflow-hidden", className)}
      style={{ height: `${height}px` }}
    >
      {/* Chat rail */}
      <div
        className="shrink-0 flex flex-col rounded-xl border border-border bg-card overflow-hidden"
        style={{ width: `${railWidth}px` }}
      >
        <div className="flex items-center gap-2 px-3 py-2.5 border-b border-border shrink-0">
          <span className="w-6 h-6 rounded-full border border-orange-400/60 flex items-center justify-center shrink-0">
            <Palette className="w-3.5 h-3.5 text-orange-500" />
          </span>
          <span className="text-[13px] font-medium truncate">{chatTitle}</span>
          <ChevronDown className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
          <span className="ml-auto flex items-center gap-2 text-muted-foreground shrink-0">
            <PanelRight className="w-4 h-4" />
            <MessageSquare className="w-4 h-4" />
          </span>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 min-h-0">
          {blocks.map((block, i) => (
            <RailBlockView key={i} block={block} />
          ))}

          {notice && (
            <div className="rounded-lg border border-blue-300/60 bg-blue-500/5 px-3 py-2.5">
              <p className="text-[13px] font-medium text-blue-700 dark:text-blue-300">
                {notice.title}
              </p>
              {notice.body && (
                <p className="text-[12px] text-muted-foreground mt-1">{notice.body}</p>
              )}
              {notice.actions && notice.actions.length > 0 && (
                <div className="flex items-center gap-2 mt-2.5">
                  {notice.actions.map((action, ai) => (
                    <span
                      key={action}
                      className={cn(
                        "px-2.5 py-1 rounded-md text-[12px]",
                        ai === 0
                          ? "border border-border bg-card"
                          : "text-muted-foreground"
                      )}
                    >
                      {action}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Composer */}
        <div className="shrink-0 border-t border-border p-3">
          <div className="rounded-lg border border-border">
            <div className="flex items-center gap-1 px-3 py-1.5 border-b border-border text-[12px]">
              {designSystem}
              <ChevronDown className="w-3 h-3 text-muted-foreground" />
            </div>
            <div className="px-3 py-2.5 text-[13px] text-muted-foreground">
              {placeholder}
            </div>
            <div className="flex items-center gap-2 px-3 pb-2.5">
              <span className="w-7 h-7 rounded-lg border border-border flex items-center justify-center">
                <Plus className="w-3.5 h-3.5" />
              </span>
              <span className="w-7 h-7 rounded-lg border border-border flex items-center justify-center">
                <AudioLines className="w-3.5 h-3.5" />
              </span>
              <span className="ml-auto flex items-center gap-2 text-[12px]">
                <span className="font-medium">{model}</span>
                <span className="text-muted-foreground">{effort}</span>
                <ChevronDown className="w-3 h-3 text-muted-foreground" />
                <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-500 text-white">
                  <Send className="w-3.5 h-3.5" />
                  Send
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Canvas */}
      <div className="flex-1 min-w-0 flex flex-col rounded-xl border border-border bg-card overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-2.5 border-b border-border shrink-0">
          <RotateCw className="w-4 h-4 text-muted-foreground shrink-0" />
          <span className="min-w-0">
            <span className="flex items-center gap-1.5">
              <span className="font-medium truncate">{canvasTitle}</span>
              <ChevronDown className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
            </span>
            {canvasMeta && (
              <span className="block text-[11px] text-muted-foreground">
                {canvasMeta}
              </span>
            )}
          </span>

          <span className="ml-auto flex items-center gap-1 text-[13px] shrink-0">
            <span className="flex items-center gap-1 px-2 py-1 rounded-md text-muted-foreground tabular-nums">
              {zoom}
            </span>

            <span className="w-px h-4 bg-border mx-1" />

            {canvasActions.map((action) => {
              const Icon = ACTION_ICON[action] ?? MessageSquare;
              return (
                <span
                  key={action}
                  title={compactActions ? action : undefined}
                  className={cn(
                    "flex items-center gap-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors",
                    compactActions ? "p-1.5" : "px-2 py-1.5"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {!compactActions && action}
                </span>
              );
            })}

            <span className="flex items-center gap-1.5 ml-1 px-3 py-1.5 rounded-lg bg-foreground text-background">
              <Share2 className="w-3.5 h-3.5" />
              Share
            </span>
            <span className="w-7 h-7 ml-1 rounded-full bg-muted flex items-center justify-center text-xs">
              {userInitial}
            </span>
          </span>
        </div>

        <div className="flex-1 overflow-y-auto bg-[#efe9df] dark:bg-zinc-900 p-6">
          {children}
        </div>
      </div>
    </div>
  );
}

function RailBlockView({ block }: { block: RailBlock }) {
  switch (block.kind) {
    case "quote":
      return (
        <pre className="rounded-lg border border-border bg-muted/40 px-3 py-2.5 text-[12px] font-mono whitespace-pre-wrap leading-relaxed">
          {block.text}
        </pre>
      );
    case "tool":
      return (
        <div className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-[13px]">
          <Zap className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
          <span className="truncate">{block.text}</span>
          <ChevronDown className="w-3.5 h-3.5 text-muted-foreground ml-auto shrink-0" />
        </div>
      );
    case "bullets":
      return (
        <ul className="space-y-1.5 pl-4">
          {(block.items ?? []).map((item, i) => {
            const match = /^\*\*(.+?)\*\*\s*(.*)$/.exec(item);
            return (
              <li key={i} className="text-[14px] leading-relaxed list-disc">
                {match ? (
                  <>
                    <strong className="font-semibold">{match[1]}</strong> {match[2]}
                  </>
                ) : (
                  item
                )}
              </li>
            );
          })}
        </ul>
      );
    case "edited":
      return (
        <div className="flex items-center gap-3 text-[12px] text-muted-foreground">
          <ThumbsUp className="w-3.5 h-3.5" />
          <ThumbsDown className="w-3.5 h-3.5" />
          <span>{block.text}</span>
        </div>
      );
    default:
      return (
        <p className="text-[14px] leading-relaxed font-serif">{block.text}</p>
      );
  }
}
