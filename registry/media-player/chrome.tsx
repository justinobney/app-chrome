import { useMemo } from "react";
import {
  Play, SkipBack, SkipForward, Shuffle, Repeat, Volume2, Heart, ListMusic,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { accentOnDark, type ChromeAccent } from "../_shared/accent";

/** Solid accent fill on a dark surface. Static strings — the scanner can't see
 *  `bg-${accent}-500`, which is why this is a map and not interpolation. */
const ACCENT_FILL: Record<ChromeAccent, string> = {
  orange: "bg-orange-500",
  amber: "bg-amber-500",
  blue: "bg-blue-500",
  purple: "bg-purple-500",
  emerald: "bg-emerald-500",
  rose: "bg-rose-500",
  neutral: "bg-zinc-200",
};

/**
 * Now-playing media player — the Spotify shape: big artwork, a scrubber,
 * transport controls, and a queue.
 *
 * The consumer form of AI-generated audio. `audio-briefing` is the compact
 * widget; this is the full "now playing" surface — the payoff slide where the
 * podcast the agent made at 6 AM is the thing on screen, and the queue is
 * everything else it narrated this week.
 *
 * Always dark: every media player is, and a light one reads as something else.
 * `accent` only tints the progress + play button (Spotify green by default);
 * the rest is semantic monochrome.
 *
 * The artwork equaliser bars are **seeded**, not `Math.random()` — the same
 * boiling-waveform trap `audio-briefing` and `recorder-device` avoid.
 */

export interface QueueTrack {
  title: string;
  meta: string;
  /** The currently-playing row. */
  active?: boolean;
  /** Small pill, e.g. "NEW" or "AI". */
  badge?: string;
}

export interface MediaPlayerProps {
  title: string;
  /** Artist / show / narrator line. */
  subtitle?: string;
  /** Small label above the title, e.g. "PODCAST · GENERATED TODAY". */
  eyebrow?: string;
  /** Gradient key for the artwork tile. */
  artwork?: "aurora" | "ember" | "slate" | "moss";
  elapsed?: string;
  duration?: string;
  /** 0–1 scrubber position. */
  progress?: number;
  playing?: boolean;
  /** Right-hand queue. */
  queueLabel?: string;
  queue?: QueueTrack[];
  accent?: ChromeAccent;
  height?: number;
  className?: string;
}

const ARTWORK: Record<string, string> = {
  aurora: "linear-gradient(135deg,#6d28d9 0%,#2563eb 50%,#059669 100%)",
  ember: "linear-gradient(135deg,#b91c1c 0%,#ea580c 55%,#f59e0b 100%)",
  slate: "linear-gradient(135deg,#334155 0%,#1e293b 60%,#0f172a 100%)",
  moss: "linear-gradient(135deg,#166534 0%,#4d7c0f 55%,#a16207 100%)",
};

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function MediaPlayer({
  title,
  subtitle,
  eyebrow,
  artwork = "aurora",
  elapsed = "0:00",
  duration = "0:00",
  progress = 0,
  playing = true,
  queueLabel = "Next in queue",
  queue = [],
  accent = "emerald",
  height = 560,
  className,
}: MediaPlayerProps) {
  const accentText = accentOnDark(accent);
  const accentBg = ACCENT_FILL[accent] ?? ACCENT_FILL.emerald;

  const bars = useMemo(() => {
    const rand = mulberry32(97);
    return Array.from({ length: 28 }, () => 20 + rand() * 80);
  }, []);

  return (
    <div
      className={cn(
        "flex rounded-xl overflow-hidden bg-zinc-900 text-zinc-100 border border-zinc-800",
        className
      )}
      style={{ height: `${height}px` }}
    >
      {/* Now playing */}
      <div className="flex-1 min-w-0 flex flex-col p-6">
        {/* Artwork */}
        <div className="flex-1 min-h-0 flex items-center justify-center">
          <div
            className="relative rounded-xl shadow-2xl overflow-hidden flex items-end w-full max-w-[300px] aspect-square"
            style={{ background: ARTWORK[artwork] }}
          >
            {/* Equaliser overlay — seeded */}
            <div className="flex items-end gap-1 w-full h-1/3 px-5 pb-5 opacity-80">
              {bars.map((h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-sm bg-white/70"
                  style={{ height: `${playing ? h : 12}%` }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Meta */}
        <div className="mt-5 flex items-end gap-3">
          <div className="min-w-0 flex-1">
            {eyebrow && (
              <div className={cn("text-[11px] font-semibold tracking-wider mb-1", accentText)}>
                {eyebrow}
              </div>
            )}
            <div className="text-xl font-bold truncate">{title}</div>
            {subtitle && <div className="text-[13px] text-zinc-400 truncate">{subtitle}</div>}
          </div>
          <Heart className="w-5 h-5 text-zinc-400 shrink-0 mb-1" />
        </div>

        {/* Scrubber */}
        <div className="mt-4">
          <div className="h-1 rounded-full bg-zinc-700 overflow-hidden">
            <div
              className={cn("h-full rounded-full", accentBg)}
              style={{ width: `${Math.max(0, Math.min(1, progress)) * 100}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] text-zinc-500 mt-1 tabular-nums">
            <span>{elapsed}</span>
            <span>{duration}</span>
          </div>
        </div>

        {/* Transport */}
        <div className="mt-3 flex items-center justify-center gap-6 text-zinc-300">
          <Shuffle className={cn("w-4 h-4", accentText)} />
          <SkipBack className="w-5 h-5" />
          <span className="w-12 h-12 rounded-full bg-white text-zinc-900 flex items-center justify-center">
            <Play className="w-5 h-5 fill-current ml-0.5" />
          </span>
          <SkipForward className="w-5 h-5" />
          <Repeat className="w-4 h-4" />
        </div>

        <div className="mt-3 flex items-center gap-2 text-zinc-500">
          <Volume2 className="w-4 h-4" />
          <span className="flex-1 h-1 rounded-full bg-zinc-700 overflow-hidden max-w-[120px]">
            <span className="block h-full w-2/3 rounded-full bg-zinc-400" />
          </span>
        </div>
      </div>

      {/* Queue */}
      {queue.length > 0 && (
        <div className="w-64 shrink-0 border-l border-zinc-800 bg-zinc-950/60 flex flex-col">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-zinc-800 shrink-0">
            <ListMusic className="w-4 h-4 text-zinc-400" />
            <span className="text-[13px] font-medium">{queueLabel}</span>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-0.5 min-h-0">
            {queue.map((t, i) => (
              <div
                key={i}
                className={cn(
                  "flex items-center gap-2 rounded-md px-2.5 py-2",
                  t.active ? "bg-white/10" : "hover:bg-white/5"
                )}
              >
                <div className="min-w-0 flex-1">
                  <div className={cn("text-[13px] truncate", t.active && accentText)}>{t.title}</div>
                  <div className="text-[11px] text-zinc-500 truncate">{t.meta}</div>
                </div>
                {t.badge && (
                  <span className={cn("text-[10px] font-medium px-1.5 py-0.5 rounded bg-white/10 shrink-0", accentText)}>
                    {t.badge}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
