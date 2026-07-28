import { useState } from "react";
import {
  Search, ChevronDown, Sparkles, Wand2, Copy, Eye, Share2, Plus, Bell,
  Play, RotateCcw, RotateCw, Download, Star, ThumbsUp, ThumbsDown, Maximize2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { accentClasses, type ChromeAccent } from "../_shared/accent";
import { Avatar, personStyle, type PersonColor } from "../_shared/people";

/**
 * Meeting-recap workspace — the Fireflies / Fathom shape: an insights rail, a
 * summary column, a transcript panel, and a scrub bar underneath.
 *
 * The three columns *are* the component. A recap tool is recognisable because
 * the same meeting is shown three ways at once — measured (talktime,
 * sentiment), summarised (bullets), and verbatim (transcript). Any single
 * column is just a list.
 *
 * Deliberately simplified against the real product: no AI-skills tab content,
 * no topic-tracker editor, no comment threads, no waveform. Those are chrome a
 * slide never gets close enough to read.
 *
 * Every panel is optional, so the same component covers "here is the whole
 * workspace" and "here is just the transcript".
 */

export interface InsightChip {
  label: string;
  count: number;
  color: PersonColor;
}

export interface SentimentRow {
  label: string;
  /** 0–100. Rendered as the row's right-hand figure. */
  percent: number;
  color: PersonColor;
}

export interface SpeakerStat {
  name: string;
  color: PersonColor;
  /** Words per minute. */
  wpm: number;
  /** Share of talk time, 0–100. Drives the bar width. */
  talktime: number;
}

export interface SummaryPoint {
  /** Bold lead-in, e.g. "Pricing". Explicit rather than parsed out of the text. */
  lead: string;
  text: string;
}

export interface NoteBlock {
  heading: string;
  body: string;
}

export interface TranscriptTurn {
  speaker: string;
  color: PersonColor;
  /** Free-form, e.g. "00:23". */
  time: string;
  text: string;
}

export interface MeetingRecapProps {
  /** Left of the title in the top bar, e.g. "#My Meetings". */
  breadcrumb?: string;
  title: string;
  owner?: string;
  ownerColor?: PersonColor;
  /** Under the title, e.g. "Jul 14 2026, 1:10 PM · English". */
  meta?: string;
  /** Top-bar view counter, e.g. "1 View". */
  viewers?: string;

  /** Insights rail. Omit any of these to drop that section. */
  filters?: InsightChip[];
  sentiments?: SentimentRow[];
  speakers?: SpeakerStat[];
  /** Renders the topic-tracker empty state with this copy. */
  trackersEmpty?: string;

  /** Centre column tabs. The first is active unless `activeTab` says otherwise. */
  tabs?: string[];
  activeTab?: string;
  summary?: SummaryPoint[];
  summaryLabel?: string;
  notes?: NoteBlock[];
  notesHeading?: string;

  /** Right panel. `assistantLabel` is the ask-the-AI tab beside "Transcript". */
  assistantLabel?: string;
  transcript?: TranscriptTurn[];

  /** Player bar. `position` is overridden when a transcript turn is selected. */
  position?: string;
  duration?: string;
  speed?: string;

  showSidebar?: boolean;
  showTranscript?: boolean;
  showPlayer?: boolean;
  accent?: ChromeAccent;
  height?: number;
  className?: string;
}

const RAIL_LABEL = "text-[10px] font-semibold uppercase tracking-wider text-muted-foreground";

export default function MeetingRecap({
  breadcrumb = "#My Meetings",
  title,
  owner,
  ownerColor = "violet",
  meta,
  viewers = "1 View",
  filters = [],
  sentiments = [],
  speakers = [],
  trackersEmpty,
  tabs = ["Notes", "AI Skills · 0"],
  activeTab,
  summary = [],
  summaryLabel = "General Summary",
  notes = [],
  notesHeading = "Notes",
  assistantLabel = "Ask AI",
  transcript = [],
  position = "00:00",
  duration = "00:00",
  speed = "1×",
  showSidebar = true,
  showTranscript = true,
  showPlayer = true,
  accent = "purple",
  height = 660,
  className,
}: MeetingRecapProps) {
  const a = accentClasses(accent);

  /** Clicking a speaker narrows the transcript to their turns. */
  const [focusSpeaker, setFocusSpeaker] = useState<string | null>(null);
  /** Clicking a turn marks it as the playhead. */
  const [activeTurn, setActiveTurn] = useState<number | null>(null);

  const current = activeTurn !== null ? transcript[activeTurn]?.time ?? position : position;
  const live = activeTab ?? tabs[0];

  return (
    <div
      className={cn(
        "flex flex-col rounded-xl border border-border bg-card overflow-hidden text-foreground",
        className
      )}
      style={{ height: `${height}px` }}
    >
      {/* Top bar */}
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border shrink-0">
        <span className="text-[13px] text-muted-foreground shrink-0">{breadcrumb}</span>
        <span className="text-[13px] text-muted-foreground/50">/</span>
        <span className="text-[13px] font-medium truncate">{title}</span>

        <span className="ml-auto flex items-center gap-3 shrink-0 text-muted-foreground">
          <span className="flex items-center gap-1.5 text-[13px]">
            <Eye className="w-4 h-4" />
            {viewers}
          </span>
          <span
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] text-white",
              a.solid
            )}
          >
            <Share2 className="w-3.5 h-3.5" />
            Share
          </span>
          <Plus className="w-4 h-4" />
          <Bell className="w-4 h-4" />
          {owner && <Avatar name={owner} color={ownerColor} size="md" variant="solid" square />}
        </span>
      </div>

      <div className="flex flex-1 min-h-0">
        {/* Insights rail */}
        {showSidebar && (
          <div className="w-60 shrink-0 border-r border-border overflow-y-auto">
            <div className="flex items-center gap-2 px-3 py-2.5 border-b border-border">
              <Search className={cn("w-4 h-4", a.text)} />
              <span className="text-[13px] font-medium">Smart Search</span>
            </div>

            {filters.length > 0 && (
              <div className="px-3 py-3 border-b border-border">
                <div className={cn(RAIL_LABEL, "mb-2")}>AI Filters</div>
                <div className="grid grid-cols-2 gap-1.5">
                  {filters.map((f) => (
                    <div
                      key={f.label}
                      className="flex items-center gap-1.5 rounded-lg bg-muted/60 px-2 py-1.5"
                    >
                      <span
                        className={cn("w-1.5 h-1.5 rounded-full shrink-0", personStyle(f.color).dot)}
                      />
                      <span className="text-[11px] truncate">{f.label}</span>
                      <span className="ml-auto text-[11px] text-muted-foreground tabular-nums">
                        {f.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {sentiments.length > 0 && (
              <div className="px-3 py-3 border-b border-border">
                <div className={cn(RAIL_LABEL, "mb-2")}>Sentiments</div>
                <div className="space-y-1">
                  {sentiments.map((s) => (
                    <div
                      key={s.label}
                      className="flex items-center gap-2 rounded-lg bg-muted/60 px-2.5 py-2"
                    >
                      <span
                        className={cn("w-1.5 h-1.5 rounded-full shrink-0", personStyle(s.color).dot)}
                      />
                      <span className="text-[12px]">{s.label}</span>
                      <span className="ml-auto text-[12px] text-muted-foreground tabular-nums">
                        {s.percent}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {speakers.length > 0 && (
              <div className="px-3 py-3 border-b border-border">
                <div className={cn(RAIL_LABEL, "mb-2")}>Speaker Talktime</div>
                <div className="flex items-center gap-2 px-1 pb-1.5 text-[9px] uppercase tracking-wider text-muted-foreground">
                  <span className="flex-1">Speakers</span>
                  <span className="w-8 text-right">WPM</span>
                  <span className="w-12 text-right">Talktime</span>
                </div>
                <div className="space-y-1">
                  {speakers.map((s) => {
                    const on = focusSpeaker === s.name;
                    return (
                      <button
                        key={s.name}
                        type="button"
                        onClick={() => setFocusSpeaker(on ? null : s.name)}
                        className={cn(
                          "w-full flex items-center gap-2 rounded-lg px-2 py-2 text-left transition-colors",
                          on ? cn(a.wash, "ring-1", a.ring) : "hover:bg-muted/60"
                        )}
                      >
                        <Avatar name={s.name} color={s.color} size="sm" square />
                        <span className="flex-1 min-w-0 text-[12px] truncate">{s.name}</span>
                        <span className="w-8 text-right text-[11px] text-muted-foreground tabular-nums">
                          {s.wpm}
                        </span>
                        <span className="w-12 flex items-center gap-1.5 justify-end">
                          <span className="flex-1 h-1 rounded-full bg-muted overflow-hidden">
                            <span
                              className={cn("block h-full rounded-full", personStyle(s.color).dot)}
                              style={{ width: `${Math.max(0, Math.min(100, s.talktime))}%` }}
                            />
                          </span>
                          <span className="text-[11px] text-muted-foreground tabular-nums">
                            {s.talktime}%
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
                {focusSpeaker && (
                  <p className="mt-2 px-1 text-[10px] text-muted-foreground">
                    Transcript filtered to {focusSpeaker} — click again to clear.
                  </p>
                )}
              </div>
            )}

            {trackersEmpty && (
              <div className="px-3 py-4">
                <div className={cn(RAIL_LABEL, "mb-3")}>Topic Trackers</div>
                <div className="text-center px-2">
                  <span className="inline-flex w-8 h-8 rounded-lg bg-muted items-center justify-center text-muted-foreground mb-2">
                    #
                  </span>
                  <p className="text-[12px] font-medium mb-1">No topic tracker</p>
                  <p className="text-[11px] text-muted-foreground leading-snug">{trackersEmpty}</p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Summary column */}
        <div className="flex-1 min-w-0 flex flex-col">
          <div className="flex items-center justify-center gap-1 px-4 py-2.5 border-b border-border shrink-0 relative">
            <div className="flex items-center gap-1 rounded-lg bg-muted/60 p-0.5">
              {tabs.map((tab) => (
                <span
                  key={tab}
                  className={cn(
                    "px-3 py-1 rounded-md text-[13px]",
                    tab === live ? "bg-card shadow-sm font-medium" : "text-muted-foreground"
                  )}
                >
                  {tab}
                </span>
              ))}
            </div>
            <Maximize2 className="w-4 h-4 text-muted-foreground absolute right-4" />
          </div>

          <div className="flex-1 overflow-y-auto px-8 py-6 min-h-0">
            <h1 className="text-xl font-semibold leading-tight mb-3">{title}</h1>

            <div className="flex items-center gap-2 text-[13px] text-muted-foreground mb-6">
              {owner && (
                <>
                  <Avatar name={owner} color={ownerColor} size="sm" variant="solid" square />
                  <span className="underline underline-offset-2 text-foreground">{owner}</span>
                </>
              )}
              {meta && <span>{meta}</span>}
            </div>

            <div className="flex items-center gap-4 mb-5 text-[13px]">
              <span className={cn("flex items-center gap-1.5 font-medium", a.text)}>
                <Sparkles className="w-4 h-4" />
                {summaryLabel}
                <ChevronDown className="w-3.5 h-3.5" />
              </span>
              <span className={cn("flex items-center gap-1.5", a.text)}>
                <Wand2 className="w-4 h-4" />
                Refine Summary
              </span>
              <Copy className="w-4 h-4 text-muted-foreground" />
            </div>

            {summary.length > 0 && (
              <ul className="space-y-3 mb-8">
                {summary.map((p) => (
                  <li key={p.lead} className="flex gap-2.5 text-[14px] leading-relaxed">
                    <span className="text-muted-foreground select-none">•</span>
                    <span>
                      <strong className="font-semibold">{p.lead}:</strong> {p.text}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            {notes.length > 0 && (
              <>
                <h2 className="text-base font-medium mb-4">{notesHeading}</h2>
                <div className="space-y-5">
                  {notes.map((n) => (
                    <div key={n.heading}>
                      <h3 className="text-[14px] font-semibold mb-1.5">{n.heading}</h3>
                      <p className="text-[14px] leading-relaxed text-muted-foreground">{n.body}</p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Transcript panel */}
        {showTranscript && (
          <div className="w-80 shrink-0 border-l border-border flex flex-col">
            <div className="flex items-center gap-4 px-4 py-2.5 border-b border-border shrink-0">
              <span className="flex items-center gap-1.5 text-[13px] text-muted-foreground">
                <span
                  className={cn(
                    "w-5 h-5 rounded flex items-center justify-center text-white text-[10px]",
                    a.solid
                  )}
                >
                  ✦
                </span>
                {assistantLabel}
              </span>
              <span className={cn("text-[13px] font-medium pb-0.5 border-b-2", a.text, a.border)}>
                Transcript
              </span>
            </div>

            <div className="px-3 py-2 border-b border-border shrink-0">
              <div className="flex items-center gap-2 rounded-lg bg-muted/60 px-2.5 py-1.5">
                <Search className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-[12px] text-muted-foreground">Find or Replace</span>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3 min-h-0">
              {transcript.map((turn, i) => {
                const dimmed = focusSpeaker !== null && turn.speaker !== focusSpeaker;
                const on = activeTurn === i;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveTurn(on ? null : i)}
                    className={cn(
                      "w-full text-left rounded-lg px-2 py-1.5 -mx-2 border-l-2 transition-all",
                      on ? cn(a.wash, a.borderL) : "border-l-transparent hover:bg-muted/50",
                      dimmed && "opacity-30"
                    )}
                  >
                    <div className="flex items-center gap-1.5 mb-1">
                      <Avatar name={turn.speaker} color={turn.color} size="sm" square />
                      <span className="text-[12px] font-medium truncate">{turn.speaker}</span>
                      <ChevronDown className="w-3 h-3 text-muted-foreground shrink-0" />
                      <span className="text-muted-foreground/60 text-[11px]">·</span>
                      <span className={cn("text-[12px] underline underline-offset-2", a.text)}>
                        {turn.time}
                      </span>
                    </div>
                    <p className="text-[13px] leading-relaxed text-muted-foreground">{turn.text}</p>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Player */}
      {showPlayer && (
        <div className="flex items-center px-4 py-2.5 border-t border-border shrink-0">
          <span className="text-[12px] tabular-nums shrink-0">
            {current}
            <span className="text-muted-foreground"> / {duration}</span>
          </span>

          <span className="flex-1 flex items-center justify-center gap-4 text-muted-foreground">
            <span className="text-[12px]">{speed}</span>
            <RotateCcw className="w-4 h-4" />
            <span
              className={cn(
                "w-9 h-9 rounded-full flex items-center justify-center text-white",
                a.solid
              )}
            >
              <Play className="w-4 h-4 fill-current" />
            </span>
            <RotateCw className="w-4 h-4" />
            <Download className="w-4 h-4" />
          </span>

          <span className="flex items-center gap-3 text-muted-foreground shrink-0">
            <Star className="w-4 h-4" />
            <ThumbsUp className="w-4 h-4" />
            <ThumbsDown className="w-4 h-4" />
          </span>
        </div>
      )}
    </div>
  );
}
