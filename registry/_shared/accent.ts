/**
 * The one knob every chrome shares.
 *
 * Harvest note: the four `TerminalMockup` copies in workshops-hub differed by
 * almost nothing except an accent colour (purple in programming-llms, emerald
 * in ai-assisted-coding). That is a prop, not a fork. Every chrome in this
 * registry takes `accent` and reads its classes from here.
 *
 * Class strings are written out in full and statically — Tailwind cannot see
 * `text-${color}-400`, so never build these by interpolation.
 */
export type ChromeAccent =
  | "orange"
  | "amber"
  | "blue"
  | "purple"
  | "emerald"
  | "rose"
  | "neutral";

export interface AccentClasses {
  /** Foreground text in the accent colour. */
  text: string;
  /** Solid fill, for play buttons and progress bars. */
  solid: string;
  /** Low-opacity wash, for highlighted rows and badges. */
  wash: string;
  /** Border in the accent colour. */
  border: string;
  /** Left-only border, for selected list rows. Written out separately because
   *  deriving it from `border` at runtime hides the class from Tailwind's
   *  scanner and the CSS never gets emitted. */
  borderL: string;
  /** Ring, for focus/selected affordances. */
  ring: string;
}

const ACCENTS: Record<ChromeAccent, AccentClasses> = {
  orange: {
    text: "text-orange-600 dark:text-orange-400",
    solid: "bg-orange-600",
    wash: "bg-orange-500/10",
    border: "border-orange-500/40",
    borderL: "border-l-orange-500",
    ring: "ring-orange-500",
  },
  amber: {
    text: "text-amber-600 dark:text-amber-400",
    solid: "bg-amber-500",
    wash: "bg-amber-500/10",
    border: "border-amber-500/40",
    borderL: "border-l-amber-500",
    ring: "ring-amber-500",
  },
  blue: {
    text: "text-blue-600 dark:text-blue-400",
    solid: "bg-blue-500",
    wash: "bg-blue-500/10",
    border: "border-blue-500/40",
    borderL: "border-l-blue-500",
    ring: "ring-blue-500",
  },
  purple: {
    text: "text-purple-600 dark:text-purple-400",
    solid: "bg-purple-500",
    wash: "bg-purple-500/10",
    border: "border-purple-500/40",
    borderL: "border-l-purple-500",
    ring: "ring-purple-500",
  },
  emerald: {
    text: "text-emerald-600 dark:text-emerald-400",
    solid: "bg-emerald-500",
    wash: "bg-emerald-500/10",
    border: "border-emerald-500/40",
    borderL: "border-l-emerald-500",
    ring: "ring-emerald-500",
  },
  rose: {
    text: "text-rose-600 dark:text-rose-400",
    solid: "bg-rose-500",
    wash: "bg-rose-500/10",
    border: "border-rose-500/40",
    borderL: "border-l-rose-500",
    ring: "ring-rose-500",
  },
  neutral: {
    text: "text-foreground",
    solid: "bg-foreground",
    wash: "bg-muted",
    border: "border-border",
    borderL: "border-l-muted-foreground",
    ring: "ring-ring",
  },
};

export function accentClasses(accent: ChromeAccent = "orange"): AccentClasses {
  return ACCENTS[accent] ?? ACCENTS.orange;
}

/**
 * Accent text for chrome whose surface is always dark regardless of theme —
 * `media-player` (Spotify), `voice-orb`, and the other intentionally-dark
 * surfaces. The theme-aware `accentClasses().text` above flips to a 600-weight
 * in light mode, which is unreadable on zinc-900, so those few keep this.
 *
 * The terminals, editors, and diff views are theme-aware now and read their
 * accent from `accentClasses().text` instead.
 */
const ON_DARK: Record<ChromeAccent, string> = {
  orange: "text-orange-400",
  amber: "text-amber-400",
  blue: "text-blue-400",
  purple: "text-purple-400",
  emerald: "text-emerald-400",
  rose: "text-rose-400",
  neutral: "text-gray-400",
};

export function accentOnDark(accent: ChromeAccent = "emerald"): string {
  return ON_DARK[accent] ?? ON_DARK.emerald;
}

export const ACCENT_NAMES = Object.keys(ACCENTS) as ChromeAccent[];
