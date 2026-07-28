import { useState, useEffect, useRef, useMemo } from "react";
import { Play, Pause, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { accentClasses, type ChromeAccent } from "../_shared/accent";

/**
 * Audio player with a waveform and a transcript that reveals in time with
 * playback. No audio is actually played — the timeline is simulated, which is
 * what you want on a slide (no autoplay policy, no asset, scrubbing is free).
 *
 * Harvested from workshops-hub `ai-assistant/.../scenes/WhatIfScene.tsx` step 1.
 * Bug fixed in harvest: the original called `Math.random()` inside render for
 * every bar, so all 50 bars re-rolled on each 50ms tick and the waveform
 * visibly boiled during playback. Heights are now seeded and memoised.
 */

export interface BriefingLine {
  /** Empty string renders as a paragraph break. */
  text: string;
  /** Milliseconds from start at which this line appears. */
  at: number;
  /** Visual emphasis. Replaces the original's `text.includes("Sarah")` checks. */
  tone?: "default" | "accent" | "warn" | "muted";
}

export interface AudioBriefingProps {
  title: string;
  /** Small dimmed text after the title, e.g. a date. */
  meta?: string;
  lines: BriefingLine[];
  /** Total run time in ms. Defaults to the last line's `at` + 1400ms. */
  duration?: number;
  accent?: ChromeAccent;
  /** Start playing on mount. */
  autoPlay?: boolean;
  /** Placeholder shown before first play. */
  emptyText?: string;
  /** Transcript viewport height in px. */
  transcriptHeight?: number;
  /** Number of waveform bars. */
  barCount?: number;
  /** Change to re-roll the waveform shape; keeps renders stable otherwise. */
  seed?: number;
  /** Hide the transcript entirely and show just the player. */
  showTranscript?: boolean;
  onComplete?: () => void;
  className?: string;
}

const TICK_MS = 50;

export default function AudioBriefing({
  title,
  meta,
  lines,
  duration,
  accent = "orange",
  autoPlay = false,
  emptyText = "Press play to hear your briefing…",
  transcriptHeight = 200,
  barCount = 50,
  seed = 1,
  showTranscript = true,
  onComplete,
  className,
}: AudioBriefingProps) {
  const a = accentClasses(accent);
  const total = duration ?? (lines.length ? lines[lines.length - 1].at + 1400 : 1000);

  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [hasPlayed, setHasPlayed] = useState(false);
  const intervalRef = useRef<number | null>(null);
  const transcriptRef = useRef<HTMLDivElement | null>(null);

  // Seeded once — see the bug note above.
  const bars = useMemo(() => {
    const rand = mulberry32(seed);
    return Array.from({ length: barCount }, (_, i) => 20 + Math.sin(i * 0.5) * 15 + rand() * 10);
  }, [barCount, seed]);

  const visibleCount = lines.filter((l) => l.at <= (progress / 100) * total).length;
  const isComplete = progress >= 100;

  const stop = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const toggle = () => {
    if (isPlaying) {
      setIsPlaying(false);
      stop();
      return;
    }
    setIsPlaying(true);
    setHasPlayed(true);
    const startedAt = Date.now() - (progress / 100) * total;
    intervalRef.current = window.setInterval(() => {
      const elapsed = Date.now() - startedAt;
      const next = Math.min((elapsed / total) * 100, 100);
      setProgress(next);
      if (next >= 100) {
        setIsPlaying(false);
        stop();
        onComplete?.();
      }
    }, TICK_MS);
  };

  /** Scrub by clicking the waveform. */
  const seekTo = (fraction: number) => {
    const pct = Math.max(0, Math.min(100, fraction * 100));
    setProgress(pct);
    setHasPlayed(true);
    if (isPlaying) {
      stop();
      const startedAt = Date.now() - (pct / 100) * total;
      intervalRef.current = window.setInterval(() => {
        const elapsed = Date.now() - startedAt;
        const next = Math.min((elapsed / total) * 100, 100);
        setProgress(next);
        if (next >= 100) {
          setIsPlaying(false);
          stop();
          onComplete?.();
        }
      }, TICK_MS);
    }
  };

  useEffect(() => {
    if (autoPlay) toggle();
    return stop;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (transcriptRef.current && visibleCount > 0) {
      transcriptRef.current.scrollTo({
        top: transcriptRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [visibleCount]);

  const toneClass = (tone: BriefingLine["tone"]) => {
    switch (tone) {
      case "accent":
        return a.text;
      case "warn":
        return "text-amber-600 dark:text-amber-400 font-medium";
      case "muted":
        return "text-muted-foreground pl-2";
      default:
        return "";
    }
  };

  return (
    <div className={cn("bg-card border border-border rounded-xl p-4 shadow-lg", className)}>
      <div className="flex items-center gap-4 mb-4">
        <button
          type="button"
          onClick={toggle}
          aria-label={isPlaying ? "Pause" : "Play"}
          className={cn(
            "w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center text-white transition-transform hover:scale-105",
            isPlaying ? "bg-muted-foreground" : a.solid
          )}
        >
          {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Volume2 className="w-4 h-4 text-muted-foreground shrink-0" />
            <span className="text-sm font-medium truncate">{title}</span>
            {meta && <span className="text-xs text-muted-foreground shrink-0">• {meta}</span>}
          </div>

          {/* Waveform — click to scrub */}
          <div
            className="relative h-8 bg-muted/50 rounded overflow-hidden cursor-pointer"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              seekTo((e.clientX - rect.left) / rect.width);
            }}
          >
            <div
              className={cn("absolute inset-y-0 left-0 transition-all", a.wash)}
              style={{ width: `${progress}%` }}
            />
            <div className="absolute inset-0 flex items-center justify-around px-1">
              {bars.map((height, i) => {
                const isPast = (i / barCount) * 100 < progress;
                return (
                  <div
                    key={i}
                    className={cn(
                      "w-1 rounded-full transition-colors duration-100",
                      isPast ? a.solid : "bg-muted-foreground/30"
                    )}
                    style={{ height: `${height}%` }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {showTranscript && (
        <div className="border-t border-border pt-4 mt-2">
          <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wide">
            Transcript
          </p>
          <div
            ref={transcriptRef}
            className="overflow-y-auto pr-2 space-y-1"
            style={{ height: `${transcriptHeight}px` }}
          >
            {!hasPlayed && (
              <p className="text-sm text-muted-foreground italic">{emptyText}</p>
            )}
            {lines.slice(0, visibleCount).map((line, i) => (
              <p
                key={i}
                className={cn(
                  "text-sm transition-all duration-300",
                  line.text === "" && "h-2",
                  toneClass(line.tone),
                  i === visibleCount - 1 && isPlaying && "animate-fade-in"
                )}
              >
                {line.text}
              </p>
            ))}
            {isComplete && <div className="h-1" />}
          </div>
        </div>
      )}
    </div>
  );
}

/** Small deterministic PRNG so the waveform is stable across renders. */
function mulberry32(seed: number) {
  let t = seed + 0x6d2b79f5;
  return () => {
    t += 0x6d2b79f5;
    let x = Math.imul(t ^ (t >>> 15), 1 | t);
    x ^= x + Math.imul(x ^ (x >>> 7), 61 | x);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}
