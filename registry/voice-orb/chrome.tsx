import { useMemo } from "react";
import { Mic, X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Realtime voice assistant — the "just talk to it" orb: a glowing blob, a state
 * label, a live transcript line, and a call-style control bar.
 *
 * The voice-mode moment nothing here captured. It ties the audio thread
 * together — `recorder-device` (capture), `elevenlabs` (the voice), this (the
 * conversation). `state` drives the whole surface: colour, label, and whether
 * the level ring reads as listening or speaking.
 *
 * Always dark (voice UIs are), no `accent` — the state colour is semantic.
 * The level ring is **seeded**, so it never boils, and there is **no default
 * animation** — a pulsing orb through a whole talk is a distraction; opt in with
 * `pulse`.
 */

export type OrbState = "idle" | "listening" | "thinking" | "speaking";

export interface VoiceOrbProps {
  state?: OrbState;
  /** Live transcript line — the partial being heard or said. */
  transcript?: string;
  /** Overrides the state's default caption. */
  caption?: string;
  /** Opt in to a gentle breathing animation. Off by default (screenshot-safe). */
  pulse?: boolean;
  /** Orb diameter in px. */
  size?: number;
  height?: number;
  className?: string;
}

interface StateStyle {
  glow: string;
  core: string;
  ring: string;
  label: string;
}

const STATES: Record<OrbState, StateStyle> = {
  idle: {
    glow: "from-zinc-500/30 to-zinc-700/10",
    core: "from-zinc-300 to-zinc-500",
    ring: "bg-zinc-400",
    label: "Tap to speak",
  },
  listening: {
    glow: "from-sky-400/40 to-blue-600/10",
    core: "from-sky-300 to-blue-500",
    ring: "bg-sky-300",
    label: "Listening…",
  },
  thinking: {
    glow: "from-violet-400/40 to-fuchsia-600/10",
    core: "from-violet-300 to-fuchsia-500",
    ring: "bg-violet-300",
    label: "Thinking…",
  },
  speaking: {
    glow: "from-emerald-400/40 to-teal-600/10",
    core: "from-emerald-300 to-teal-500",
    ring: "bg-emerald-300",
    label: "Speaking",
  },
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

export default function VoiceOrb({
  state = "listening",
  transcript,
  caption,
  pulse = false,
  size = 180,
  height = 420,
  className,
}: VoiceOrbProps) {
  const s = STATES[state];
  const active = state === "listening" || state === "speaking";

  // Level bars around the ring — seeded, flat when idle/thinking.
  const bars = useMemo(() => {
    const rand = mulberry32(state.length * 131 + size);
    return Array.from({ length: 40 }, () => (active ? 30 + rand() * 70 : 14));
  }, [state, size, active]);

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-xl bg-zinc-950 text-zinc-100 border border-zinc-800 overflow-hidden",
        className
      )}
      style={{ height: `${height}px` }}
    >
      {/* Orb */}
      <div className="relative flex items-center justify-center" style={{ width: size * 1.6, height: size * 1.6 }}>
        {/* Level ring */}
        <div className="absolute inset-0 flex items-center justify-center">
          {bars.map((h, i) => (
            <span
              key={i}
              className={cn("absolute rounded-full opacity-70", s.ring)}
              style={{
                width: "2px",
                height: `${h * 0.18 + 6}px`,
                transform: `rotate(${(i / bars.length) * 360}deg) translateY(-${size * 0.62}px)`,
              }}
            />
          ))}
        </div>

        {/* Glow */}
        <div
          className={cn("absolute rounded-full bg-gradient-to-br blur-2xl", s.glow, pulse && "animate-pulse")}
          style={{ width: size * 1.3, height: size * 1.3 }}
        />
        {/* Core */}
        <div
          className={cn("relative rounded-full bg-gradient-to-br shadow-2xl", s.core)}
          style={{ width: size, height: size }}
        >
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,0.6),transparent_45%)]" />
        </div>
      </div>

      {/* Caption */}
      <div className="mt-8 text-[13px] font-medium tracking-wide text-zinc-400">
        {caption ?? s.label}
      </div>

      {/* Transcript */}
      {transcript && (
        <div className="mt-3 max-w-sm px-6 text-center text-[15px] leading-relaxed text-zinc-100">
          “{transcript}”
        </div>
      )}

      {/* Controls */}
      <div className="mt-8 flex items-center gap-4">
        <span className="w-11 h-11 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-300">
          <Mic className="w-5 h-5" />
        </span>
        <span className="w-11 h-11 rounded-full bg-red-600 flex items-center justify-center text-white">
          <X className="w-5 h-5" />
        </span>
      </div>
    </div>
  );
}
