import {
  FileText, FileAudio, Globe, Plus, Check, Sparkles, Headphones, Play,
  Network, StickyNote, Send,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { accentClasses, type ChromeAccent } from "../_shared/accent";

/**
 * NotebookLM — the grounded-research shape: a Sources rail, a chat grounded in
 * those sources with inline citations, and a Studio rail that turns them into an
 * audio overview.
 *
 * **Three panes, and the middle one is grounded.** What makes it NotebookLM and
 * not a chat window is that answers cite the sources by number, and the Studio
 * turns the whole set into a podcast. Either alone is a different, weaker slide.
 *
 * The citation chips are **explicit data** on a message, not parsed out of the
 * text — a slide author says which sources a claim leans on.
 */

export type SourceType = "doc" | "audio" | "web";

export interface Source {
  title: string;
  type?: SourceType;
  /** Included in the grounding set. */
  selected?: boolean;
}

export interface NotebookMessage {
  role: "user" | "assistant";
  text: string;
  /** Assistant only — 1-based source indices this answer cites. */
  citations?: number[];
}

export interface StudioAudio {
  title: string;
  meta?: string;
  /** "ready" shows a play button; "generating" shows a progress note. */
  state?: "ready" | "generating";
}

export interface NotebookLMProps {
  notebookTitle: string;
  sources?: Source[];
  messages?: NotebookMessage[];
  audio?: StudioAudio;
  /** Composer hint. */
  placeholder?: string;
  accent?: ChromeAccent;
  height?: number;
  className?: string;
}

const SOURCE_ICON: Record<SourceType, typeof FileText> = {
  doc: FileText,
  audio: FileAudio,
  web: Globe,
};

export default function NotebookLM({
  notebookTitle,
  sources = [],
  messages = [],
  audio,
  placeholder = "Ask about your sources…",
  accent = "blue",
  height = 640,
  className,
}: NotebookLMProps) {
  const a = accentClasses(accent);

  return (
    <div
      className={cn(
        "flex rounded-xl border border-border bg-card overflow-hidden text-foreground",
        className
      )}
      style={{ height: `${height}px` }}
    >
      {/* Sources */}
      <div className="w-60 shrink-0 border-r border-border flex flex-col">
        <div className="flex items-center gap-2 px-3 py-3 border-b border-border shrink-0">
          <span className="text-[13px] font-medium">Sources</span>
          <Plus className="w-4 h-4 text-muted-foreground ml-auto" />
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-0.5 min-h-0">
          {sources.map((s, i) => {
            const Icon = SOURCE_ICON[s.type ?? "doc"];
            return (
              <div key={i} className="flex items-center gap-2.5 rounded-lg px-2 py-2 hover:bg-muted/50">
                <Icon className="w-4 h-4 text-muted-foreground shrink-0" />
                <span className="flex-1 min-w-0 text-[13px] truncate">{s.title}</span>
                <span
                  className={cn(
                    "w-4 h-4 rounded border flex items-center justify-center shrink-0",
                    s.selected ? cn(a.solid, "border-transparent text-white") : "border-border"
                  )}
                >
                  {s.selected && <Check className="w-3 h-3" />}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Chat */}
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="px-4 py-3 border-b border-border shrink-0">
          <div className="text-[14px] font-semibold truncate">{notebookTitle}</div>
          <div className="text-[12px] text-muted-foreground">
            {sources.filter((s) => s.selected ?? true).length} sources · grounded
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
          {messages.map((m, i) =>
            m.role === "user" ? (
              <div key={i} className="flex justify-end">
                <span className={cn("max-w-[80%] rounded-2xl rounded-br-md px-3.5 py-2 text-[13px] text-white", a.solid)}>
                  {m.text}
                </span>
              </div>
            ) : (
              <div key={i} className="flex gap-2.5">
                <span className={cn("w-7 h-7 rounded-lg flex items-center justify-center text-white shrink-0", a.solid)}>
                  <Sparkles className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[14px] leading-relaxed">{m.text}</p>
                  {m.citations && m.citations.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {m.citations.map((c) => (
                        <span
                          key={c}
                          className={cn(
                            "w-5 h-5 rounded flex items-center justify-center text-[11px] font-medium",
                            a.wash,
                            a.text
                          )}
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )
          )}
        </div>

        <div className="p-3 border-t border-border shrink-0">
          <div className="flex items-center gap-2 rounded-xl border border-border px-3 py-2.5">
            <span className="flex-1 text-[13px] text-muted-foreground">{placeholder}</span>
            <span className={cn("w-7 h-7 rounded-lg flex items-center justify-center text-white", a.solid)}>
              <Send className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </div>

      {/* Studio */}
      <div className="w-64 shrink-0 border-l border-border flex flex-col">
        <div className="px-3 py-3 border-b border-border shrink-0">
          <span className="text-[13px] font-medium">Studio</span>
        </div>
        <div className="flex-1 overflow-y-auto p-3 space-y-3 min-h-0">
          {audio && (
            <div className={cn("rounded-xl border p-3", a.border, a.wash)}>
              <div className="flex items-center gap-2 mb-2">
                <Headphones className={cn("w-4 h-4", a.text)} />
                <span className="text-[12px] font-semibold">Audio Overview</span>
              </div>
              <div className="text-[13px] font-medium leading-snug">{audio.title}</div>
              {audio.meta && <div className="text-[11px] text-muted-foreground mt-0.5">{audio.meta}</div>}
              {audio.state === "generating" ? (
                <div className="mt-3 flex items-center gap-2 text-[12px] text-muted-foreground">
                  <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse", a.solid)} />
                  Generating conversation…
                </div>
              ) : (
                <button
                  type="button"
                  className={cn("mt-3 w-full flex items-center justify-center gap-1.5 py-2 rounded-lg text-white text-[13px]", a.solid)}
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Play
                </button>
              )}
            </div>
          )}

          <button type="button" className="w-full flex items-center gap-2.5 rounded-lg border border-border px-3 py-2.5 text-[13px] text-left">
            <Network className="w-4 h-4 text-muted-foreground" />
            Mind map
          </button>
          <button type="button" className="w-full flex items-center gap-2.5 rounded-lg border border-border px-3 py-2.5 text-[13px] text-left">
            <StickyNote className="w-4 h-4 text-muted-foreground" />
            Study guide
          </button>
        </div>
      </div>
    </div>
  );
}
