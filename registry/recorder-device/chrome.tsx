import { useMemo } from "react";
import { cn } from "@/lib/utils";

/**
 * Pocket voice recorder — the Plaud Note shape: a matte card with a slide
 * cover, one round button, and a narrow status strip.
 *
 * The registry's first piece of **hardware** rather than app chrome. It earns a
 * place for the same reason the app frames do: a slide about capture needs the
 * physical object, and drawing one per deck is how four TerminalMockups
 * happened.
 *
 * Drawn entirely in CSS — no image asset, so it scales to any slide and
 * recolours with `state`.
 *
 * The level meter is **seeded, not random**. `Math.random()` in a render body
 * re-rolls every frame; the harvested waveform visibly boiled at 20fps because
 * of it. Same bug, avoided the same way.
 */

export type RecorderState = "idle" | "recording" | "paused" | "syncing";

export interface RecorderDeviceProps {
  /** Wordmark on the body. Generic by default — see Fidelity in the contract. */
  brand?: string;
  state?: RecorderState;
  /** Status-strip clock, e.g. "12:04". Falls back to the state's own label. */
  elapsed?: string;
  /** 0–100. */
  battery?: number;
  /** 0–100 input level. Scales the meter; does not animate it. */
  level?: number;
  bars?: number;
  /** Line under the device, e.g. "In a jacket pocket, 40 minutes". */
  caption?: string;
  /** Device width in px; height follows the card ratio. */
  width?: number;
  className?: string;
}

interface StateStyle {
  /** Ring around the button. */
  ring: string;
  /** Button centre. */
  dot: string;
  /** Status text and meter. */
  text: string;
  meter: string;
  label: string;
}

const STATES: Record<RecorderState, StateStyle> = {
  idle: {
    ring: "border-zinc-600",
    dot: "bg-zinc-500",
    text: "text-zinc-400",
    meter: "bg-zinc-600",
    label: "Ready",
  },
  recording: {
    ring: "border-red-500/70",
    dot: "bg-red-500",
    text: "text-red-400",
    meter: "bg-red-500",
    label: "Recording",
  },
  paused: {
    ring: "border-amber-500/70",
    dot: "bg-amber-500",
    text: "text-amber-400",
    meter: "bg-amber-500",
    label: "Paused",
  },
  syncing: {
    ring: "border-sky-500/70",
    dot: "bg-sky-500",
    text: "text-sky-400",
    meter: "bg-sky-500",
    label: "Syncing",
  },
};

/** Woven-carbon body. A gradient pair, so there is no image to ship. */
const CARBON: React.CSSProperties = {
  backgroundColor: "#141417",
  backgroundImage: [
    "repeating-linear-gradient(45deg, rgba(255,255,255,0.055) 0 2px, transparent 2px 4px)",
    "repeating-linear-gradient(-45deg, rgba(255,255,255,0.045) 0 2px, transparent 2px 4px)",
  ].join(","),
  backgroundSize: "7px 7px",
};

/** Small deterministic PRNG — same fix as the audio-briefing waveform. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function RecorderDevice({
  brand = "RECORDER",
  state = "recording",
  elapsed,
  battery = 84,
  level = 70,
  bars = 14,
  caption,
  width = 220,
  className,
}: RecorderDeviceProps) {
  const s = STATES[state] ?? STATES.idle;
  const quiet = state === "idle" || state === "syncing";

  const heights = useMemo(() => {
    const rand = mulberry32(bars * 977 + Math.round(level));
    const scale = Math.max(0, Math.min(100, level)) / 100;
    return Array.from({ length: bars }, () => 22 + rand() * 78 * scale);
  }, [bars, level]);

  /** Card proportions, then the strip is a fixed slice of the bottom. */
  const height = Math.round(width * 1.58);

  return (
    <div className={cn("inline-flex flex-col items-center gap-3", className)}>
      <div
        className="relative rounded-[18px] overflow-hidden shadow-2xl ring-1 ring-black/40 flex flex-col"
        style={{ ...CARBON, width: `${width}px`, height: `${height}px` }}
      >
        {/* Body — brushed sheen and the wordmark */}
        <div className="relative flex-1 min-h-0">
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.10) 0%, transparent 42%, transparent 62%, rgba(255,255,255,0.05) 100%)",
            }}
          />
          <div className="absolute inset-x-0 bottom-4 flex justify-center">
            <span className="text-[11px] font-semibold tracking-[0.35em] text-zinc-500/80 select-none">
              {brand}
            </span>
          </div>
        </div>

        {/* Slide cover — button and status strip */}
        <div className="shrink-0 border-t border-white/10 bg-black/45 backdrop-blur-[1px] px-3 py-3 flex items-center gap-3">
          <span
            className={cn(
              "shrink-0 rounded-full border-2 flex items-center justify-center bg-zinc-900/80",
              s.ring
            )}
            style={{ width: `${width * 0.2}px`, height: `${width * 0.2}px` }}
          >
            <span className={cn("rounded-full", s.dot)} style={{ width: "34%", height: "34%" }} />
          </span>

          {/* Status strip */}
          <span className="flex-1 min-w-0 flex flex-col gap-1.5">
            <span className="flex items-center gap-1.5">
              <span className={cn("text-[10px] font-medium tracking-wide truncate", s.text)}>
                {elapsed ?? s.label}
              </span>
              <span className="ml-auto flex items-center gap-1 shrink-0">
                <span className="relative w-5 h-2.5 rounded-[2px] border border-zinc-500">
                  <span
                    className="absolute inset-y-[1px] left-[1px] rounded-[1px] bg-zinc-300"
                    style={{ width: `${Math.max(0, Math.min(100, battery)) * 0.72}%` }}
                  />
                </span>
                <span className="text-[9px] text-zinc-400 tabular-nums">{battery}%</span>
              </span>
            </span>

            <span className="flex items-end gap-[2px] h-4">
              {heights.map((h, i) => (
                <span
                  key={i}
                  className={cn("flex-1 rounded-[1px]", quiet ? "bg-zinc-700" : s.meter)}
                  style={{ height: `${quiet ? 18 : h}%` }}
                />
              ))}
            </span>
          </span>
        </div>
      </div>

      {caption && (
        <span className="text-xs text-muted-foreground text-center max-w-[16rem]">{caption}</span>
      )}
    </div>
  );
}
