import type { ComponentType } from "react";
import { cn } from "@/lib/utils";

/**
 * Ambient e-ink briefing surface — the TRMNL / smart-display shape: a low-power
 * always-on panel the agent refreshes, in pure greyscale.
 *
 * The third ambient surface. `recorder-device` captures, `audio-briefing` plays
 * back, this is the *glanceable* output — your day on the desk, updated while
 * you slept.
 *
 * **Greyscale is the identity, not a theme.** E-ink cannot show colour, so there
 * is no `accent` prop and nothing here is tinted — the constraint is the point,
 * and a colour on this surface would read as "just a screen". The paper tone, a
 * faint dither texture, and the "updated" stamp are what sell it as e-ink.
 *
 * Always the same in light or dark mode: it is a physical panel, not a webpage.
 */

export interface EinkSection {
  /** Small heading, e.g. "SCHEDULE". */
  label: string;
  items: EinkItem[];
}

export interface EinkItem {
  /** Left column — a time, a checkbox glyph, a bullet. */
  lead?: string;
  text: string;
  /** Struck through — a done task, a past event. */
  done?: boolean;
  /** Heavier weight — the thing that matters most in the section. */
  emphasis?: boolean;
}

export interface EinkDisplayProps {
  /** Big top-left line, e.g. "Friday". */
  heading: string;
  /** Under the heading, e.g. "July 24". */
  subheading?: string;
  /** Top-right glyph, e.g. a weather icon. */
  BadgeIcon?: ComponentType<{ className?: string }>;
  /** Top-right figure, e.g. "72°". */
  badge?: string;
  /** One-line brief across the top. */
  brief?: string;
  sections?: EinkSection[];
  /** Footer stamp, e.g. "Updated 6:00 AM". */
  updated?: string;
  /** Draw the matte device bezel. */
  bezel?: boolean;
  /** Faint ghost of a refresh — the e-ink smear. */
  ghosting?: boolean;
  /** Screen width in px; height follows a 3:2 panel ratio. */
  width?: number;
  className?: string;
}

export default function EinkDisplay({
  heading,
  subheading,
  BadgeIcon,
  badge,
  brief,
  sections = [],
  updated,
  bezel = true,
  ghosting = true,
  width = 460,
  className,
}: EinkDisplayProps) {
  const screen = (
    <div
      className="relative w-full overflow-hidden text-zinc-900"
      style={{ height: `${Math.round(width * 0.66)}px`, background: "#e8e6e0" }}
    >
      {/* Dither texture — a faint dot grid, so the paper isn't flat */}
      <div
        className="absolute inset-0 opacity-[0.5] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#00000022 0.5px, transparent 0.5px)",
          backgroundSize: "3px 3px",
        }}
      />
      {/* Refresh ghost — a barely-there horizontal smear */}
      {ghosting && (
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.06]"
          style={{
            background: "repeating-linear-gradient(0deg,#000 0 1px,transparent 1px 5px)",
          }}
        />
      )}

      <div className="relative h-full flex flex-col px-6 py-5">
        {/* Header */}
        <div className="flex items-start justify-between border-b-2 border-zinc-900 pb-3 shrink-0">
          <div>
            <div className="text-3xl font-bold leading-none tracking-tight">{heading}</div>
            {subheading && (
              <div className="text-[13px] font-medium text-zinc-700 mt-1 uppercase tracking-wide">
                {subheading}
              </div>
            )}
          </div>
          {(badge || BadgeIcon) && (
            <div className="flex items-center gap-1.5">
              {BadgeIcon && <BadgeIcon className="w-6 h-6" />}
              {badge && <span className="text-2xl font-semibold tabular-nums">{badge}</span>}
            </div>
          )}
        </div>

        {/* Brief */}
        {brief && (
          <p className="text-[13px] leading-snug text-zinc-800 py-2.5 border-b border-zinc-400 shrink-0">
            {brief}
          </p>
        )}

        {/* Sections */}
        <div className="flex-1 min-h-0 grid grid-cols-2 gap-x-6 gap-y-3 pt-3 overflow-hidden">
          {sections.map((section) => (
            <div key={section.label} className="min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-500 mb-1.5">
                {section.label}
              </div>
              <div className="space-y-1">
                {section.items.map((item, i) => (
                  <div key={i} className="flex gap-2 text-[13px] leading-tight">
                    {item.lead && (
                      <span className="shrink-0 tabular-nums text-zinc-600 font-medium w-11">
                        {item.lead}
                      </span>
                    )}
                    <span
                      className={cn(
                        "min-w-0",
                        item.done && "line-through text-zinc-400",
                        item.emphasis && "font-semibold"
                      )}
                    >
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer stamp */}
        {updated && (
          <div className="flex items-center justify-between text-[10px] text-zinc-500 pt-2 border-t border-zinc-400 shrink-0 uppercase tracking-wide">
            <span>{updated}</span>
            <span>E-ink · refreshes hourly</span>
          </div>
        )}
      </div>
    </div>
  );

  if (!bezel) {
    return (
      <div className={cn("inline-block rounded-sm overflow-hidden ring-1 ring-black/10", className)} style={{ width: `${width}px` }}>
        {screen}
      </div>
    );
  }

  return (
    <div
      className={cn("inline-block bg-zinc-100 shadow-xl", className)}
      style={{ width: `${width + 40}px`, padding: "20px", borderRadius: "14px" }}
    >
      <div className="rounded-sm overflow-hidden ring-1 ring-black/20" style={{ width: `${width}px` }}>
        {screen}
      </div>
    </div>
  );
}
