import { cn } from "@/lib/utils";

/**
 * Shared participant identity: colour, initials, avatar.
 *
 * Factored the moment `meeting-recap` and `video-call` both needed it — the
 * same reason `googleAppBar` and `agentAppShell` exist. Without it the two
 * would drift exactly the way the four `TerminalMockup` copies did.
 *
 * **Colour is always a prop.** The harvested source picked a speaker's colour
 * with `line.text.includes("Sarah")`; deriving it from the name is the
 * domain-logic-in-styling defect this registry exists to stop. Initials are
 * derived (they're mechanical), colour never is.
 */

export type PersonColor =
  | "violet"
  | "emerald"
  | "amber"
  | "blue"
  | "rose"
  | "slate";

export interface PersonStyle {
  /** Solid fill with white text — large avatars, dark surfaces. */
  solid: string;
  /** Tinted background — small badges on light surfaces. */
  soft: string;
  /** Foreground to pair with `soft`. Also used for bare dots. */
  text: string;
  /** Dot / bar fill. Solid colour, no text pairing. */
  dot: string;
  /** Ring for an active or speaking state. */
  ring: string;
}

const PEOPLE: Record<PersonColor, PersonStyle> = {
  violet: {
    solid: "bg-violet-500 text-white",
    soft: "bg-violet-100 dark:bg-violet-500/20",
    text: "text-violet-700 dark:text-violet-300",
    dot: "bg-violet-500",
    ring: "ring-violet-400",
  },
  emerald: {
    solid: "bg-emerald-500 text-white",
    soft: "bg-emerald-100 dark:bg-emerald-500/20",
    text: "text-emerald-700 dark:text-emerald-300",
    dot: "bg-emerald-500",
    ring: "ring-emerald-400",
  },
  amber: {
    solid: "bg-amber-500 text-white",
    soft: "bg-amber-100 dark:bg-amber-500/20",
    text: "text-amber-700 dark:text-amber-300",
    dot: "bg-amber-500",
    ring: "ring-amber-400",
  },
  blue: {
    solid: "bg-blue-500 text-white",
    soft: "bg-blue-100 dark:bg-blue-500/20",
    text: "text-blue-700 dark:text-blue-300",
    dot: "bg-blue-500",
    ring: "ring-blue-400",
  },
  rose: {
    solid: "bg-rose-500 text-white",
    soft: "bg-rose-100 dark:bg-rose-500/20",
    text: "text-rose-700 dark:text-rose-300",
    dot: "bg-rose-500",
    ring: "ring-rose-400",
  },
  slate: {
    solid: "bg-slate-500 text-white",
    soft: "bg-slate-100 dark:bg-slate-500/20",
    text: "text-slate-700 dark:text-slate-300",
    dot: "bg-slate-500",
    ring: "ring-slate-400",
  },
};

export function personStyle(color: PersonColor = "slate"): PersonStyle {
  return PEOPLE[color] ?? PEOPLE.slate;
}

export const PERSON_COLORS = Object.keys(PEOPLE) as PersonColor[];

/** "Alex Morgan" → "AM". Mechanical, so deriving it is fine. */
export function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0]!.slice(0, 1).toUpperCase();
  return (parts[0]![0]! + parts[parts.length - 1]![0]!).toUpperCase();
}

export type AvatarSize = "xs" | "sm" | "md" | "lg";

const SIZE: Record<AvatarSize, string> = {
  xs: "w-4 h-4 text-[8px]",
  sm: "w-5 h-5 text-[10px]",
  md: "w-8 h-8 text-[11px]",
  lg: "w-16 h-16 text-lg",
};

export interface AvatarProps {
  name: string;
  color?: PersonColor;
  size?: AvatarSize;
  /** `soft` tints the background; `solid` fills it and goes white-on-colour. */
  variant?: "soft" | "solid";
  /** Rounded square instead of a circle — the meeting-app list convention. */
  square?: boolean;
  /** Override the derived initials (a bot glyph, a single letter). */
  label?: string;
  className?: string;
}

export function Avatar({
  name,
  color = "slate",
  size = "sm",
  variant = "soft",
  square = false,
  label,
  className,
}: AvatarProps) {
  const s = personStyle(color);
  return (
    <span
      title={name}
      className={cn(
        "shrink-0 inline-flex items-center justify-center font-semibold select-none",
        SIZE[size],
        square ? "rounded" : "rounded-full",
        variant === "solid" ? s.solid : cn(s.soft, s.text),
        className
      )}
    >
      {label ?? initialsOf(name)}
    </span>
  );
}
