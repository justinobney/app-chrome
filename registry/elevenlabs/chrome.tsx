import { useMemo } from "react";
import { Play, Download, Sparkles, ChevronDown, Mic2, Settings2 } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Text-to-speech studio — the ElevenLabs shape: a script box, a voice selector,
 * generation settings, and generated clips with a waveform.
 *
 * **Axis-2: the tool that made the audio.** `audio-briefing` and `media-player`
 * play the brief back; this is where the voice is generated — the "we built the
 * narration into the product" surface. It's the studio, not the API
 * (`ai-playground` is the API console analog).
 *
 * Theme-aware: a light studio in light mode, the dark studio under `.dark`. No
 * `accent` prop — the studio is monochrome with a single violet action, which is
 * the product's own restraint. Waveforms are **seeded**, keyed on the clip, so
 * they don't boil.
 */

export interface VoiceSetting {
  label: string;
  /** 0–1, drawn as a track. */
  value: number;
}

export interface GeneratedClip {
  label: string;
  duration: string;
  /** Seed for the waveform, so each clip looks distinct but stable. */
  seed?: number;
}

export interface ElevenLabsProps {
  /** Project name in the top bar. */
  name?: string;
  /** The script being voiced. */
  text: string;
  voiceName?: string;
  /** Descriptor pills under the voice, e.g. ["Calm", "Narration"]. */
  voiceTags?: string[];
  model?: string;
  settings?: VoiceSetting[];
  clips?: GeneratedClip[];
  /** Generate button reads "Generating…". */
  generating?: boolean;
  height?: number;
  className?: string;
}

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function Waveform({ seed }: { seed: number }) {
  const bars = useMemo(() => {
    const rand = mulberry32(seed);
    return Array.from({ length: 48 }, () => 15 + rand() * 85);
  }, [seed]);
  return (
    <div className="flex items-center gap-[2px] h-8 flex-1">
      {bars.map((h, i) => (
        <span key={i} className="flex-1 rounded-sm bg-violet-500/70 dark:bg-violet-400/70" style={{ height: `${h}%` }} />
      ))}
    </div>
  );
}

export default function ElevenLabs({
  name = "Untitled project",
  text,
  voiceName = "Narrator",
  voiceTags = [],
  model = "Multilingual v2",
  settings = [],
  clips = [],
  generating = false,
  height = 620,
  className,
}: ElevenLabsProps) {
  return (
    <div
      className={cn(
        "flex flex-col rounded-xl overflow-hidden bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-800",
        className
      )}
      style={{ height: `${height}px` }}
    >
      {/* Top bar */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 shrink-0">
        <Mic2 className="w-4 h-4 text-violet-600 dark:text-violet-400" />
        <span className="text-[14px] font-medium">{name}</span>
        <span className="ml-auto flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-zinc-200 dark:border-zinc-700 text-[12px]">
          {model}
          <ChevronDown className="w-3.5 h-3.5 text-zinc-500" />
        </span>
      </div>

      <div className="flex flex-1 min-h-0">
        {/* Script + clips */}
        <div className="flex-1 min-w-0 flex flex-col border-r border-zinc-200 dark:border-zinc-800">
          <div className="flex-1 overflow-y-auto p-5 min-h-0">
            <p className="text-[15px] leading-relaxed whitespace-pre-wrap text-zinc-700 dark:text-zinc-200">{text}</p>
          </div>

          {/* Generate bar */}
          <div className="px-5 py-3 border-t border-zinc-200 dark:border-zinc-800 shrink-0 flex items-center gap-3">
            <span className="text-[12px] text-zinc-500">{text.length} characters</span>
            <span
              className={cn(
                "ml-auto flex items-center gap-1.5 px-4 py-2 rounded-lg bg-violet-500 text-white text-[13px] font-medium",
                generating && "opacity-60"
              )}
            >
              <Sparkles className="w-4 h-4" />
              {generating ? "Generating…" : "Generate speech"}
            </span>
          </div>

          {/* Clips */}
          {clips.length > 0 && (
            <div className="px-5 py-3 border-t border-zinc-200 dark:border-zinc-800 shrink-0 space-y-2 max-h-44 overflow-y-auto">
              {clips.map((c, i) => (
                <div key={i} className="flex items-center gap-3 rounded-lg bg-zinc-100 dark:bg-zinc-900 px-3 py-2.5">
                  <span className="w-8 h-8 rounded-full bg-violet-500 text-white flex items-center justify-center shrink-0">
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  </span>
                  <Waveform seed={c.seed ?? i + 1} />
                  <span className="text-[12px] text-zinc-500 tabular-nums shrink-0">{c.duration}</span>
                  <Download className="w-4 h-4 text-zinc-500 shrink-0" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Voice + settings */}
        <div className="w-64 shrink-0 overflow-y-auto p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-2">
            Voice
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-3 mb-5">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 shrink-0" />
              <div className="min-w-0">
                <div className="text-[13px] font-medium truncate">{voiceName}</div>
                <div className="flex flex-wrap gap-1 mt-0.5">
                  {voiceTags.map((t) => (
                    <span key={t} className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-3">
            <Settings2 className="w-3.5 h-3.5" />
            Settings
          </div>
          <div className="space-y-4">
            {settings.map((s) => (
              <div key={s.label}>
                <div className="flex justify-between text-[12px] mb-1.5">
                  <span className="text-zinc-500 dark:text-zinc-400">{s.label}</span>
                  <span className="tabular-nums text-zinc-600 dark:text-zinc-300">{Math.round(s.value * 100)}%</span>
                </div>
                <div className="h-1 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden relative">
                  <div className="h-full bg-violet-500 rounded-full" style={{ width: `${s.value * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
