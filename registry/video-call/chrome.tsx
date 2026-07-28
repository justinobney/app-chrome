import {
  Mic, MicOff, Video, MonitorUp, Hand, Captions, MoreVertical,
  PhoneOff, Users, MessageSquare, Bot, Info,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, personStyle, type PersonColor } from "../_shared/people";

/**
 * Video call — the Google Meet shape, with the notetaker bot shown as a
 * participant rather than hidden.
 *
 * **That is the whole reason this exists.** A recording bot sitting in the call
 * alongside the humans is now an ordinary meeting, and no stock mockup shows
 * it. The bot gets a distinct tile (dashed frame, bot glyph, recording caption)
 * and its own section in the people panel, so a room reading the slide can tell
 * at a glance who is a person and what is software.
 *
 * Theme-aware: Meet's light UI in light mode, the dark call under `.dark`. Tiles
 * stay a neutral surface in both, with the name scrim kept dark either way (as
 * Meet does).
 *
 * No `accent` prop: the colours here are semantic, not decorative. Red means
 * leave and record, blue means an active control. Recolouring them would break
 * what the frame is saying.
 */

export interface Participant {
  name: string;
  /** Ignored for bots, which get their own treatment. */
  color?: PersonColor;
  muted?: boolean;
  /** Draws the speaking ring in the participant's own colour. */
  speaking?: boolean;
  /** Adds the "(You)" suffix in the people panel. */
  self?: boolean;
  /** Renders as an app/bot tile and files under the bots heading. */
  bot?: boolean;
  /** People-panel sub-label, e.g. "Recording · transcribing". */
  note?: string;
}

export interface VideoCallProps {
  meetingName?: string;
  /** Shown under the name, e.g. "abc-defg-hij". */
  meetingCode?: string;
  /** Free-form, e.g. "24:18". */
  elapsed?: string;
  /** Red REC pill in the top bar. */
  recording?: boolean;
  recordingLabel?: string;
  participants: Participant[];
  /** Name to feature large, with the rest in a strip beneath. */
  spotlight?: string;
  showPeoplePanel?: boolean;
  peopleLabel?: string;
  botsLabel?: string;
  height?: number;
  className?: string;
}

/** Static column classes — Tailwind cannot see `grid-cols-${n}`. */
const COLS: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
};

function gridCols(n: number): string {
  if (n <= 1) return COLS[1]!;
  if (n <= 4) return COLS[2]!;
  if (n <= 9) return COLS[3]!;
  return COLS[4]!;
}

export default function VideoCall({
  meetingName = "Team call",
  meetingCode,
  elapsed,
  recording = true,
  recordingLabel = "Recording",
  participants,
  spotlight,
  showPeoplePanel = true,
  peopleLabel = "In the call",
  botsLabel = "Apps & bots",
  height = 560,
  className,
}: VideoCallProps) {
  const featured = spotlight
    ? participants.find((p) => p.name === spotlight)
    : undefined;
  const rest = featured ? participants.filter((p) => p !== featured) : participants;

  const people = participants.filter((p) => !p.bot);
  const bots = participants.filter((p) => p.bot);

  return (
    <div
      className={cn(
        "flex flex-col rounded-xl overflow-hidden bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-800",
        className
      )}
      style={{ height: `${height}px` }}
    >
      {/* Top bar */}
      <div className="flex items-center gap-3 px-4 py-2.5 border-b border-zinc-200 dark:border-zinc-800 shrink-0">
        <span className="min-w-0">
          <span className="block text-sm font-medium truncate">{meetingName}</span>
          {meetingCode && (
            <span className="block text-[11px] text-zinc-500 font-mono">{meetingCode}</span>
          )}
        </span>

        {recording && (
          <span className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-red-500/15 text-red-600 dark:text-red-400 text-[11px] font-medium shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
            {recordingLabel}
          </span>
        )}

        <span className="ml-auto flex items-center gap-3 text-zinc-500 dark:text-zinc-400 shrink-0">
          {elapsed && <span className="text-[12px] tabular-nums">{elapsed}</span>}
          <Info className="w-4 h-4" />
        </span>
      </div>

      <div className="flex flex-1 min-h-0">
        {/* Tiles */}
        <div className="flex-1 min-w-0 p-3 flex flex-col gap-3">
          {featured ? (
            <>
              <Tile participant={featured} className="flex-1" big />
              {rest.length > 0 && (
                <div className="flex gap-3 shrink-0 h-24">
                  {rest.map((p) => (
                    <Tile key={p.name} participant={p} className="w-36" />
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className={cn("grid gap-3 flex-1 min-h-0", gridCols(rest.length))}>
              {rest.map((p) => (
                <Tile key={p.name} participant={p} />
              ))}
            </div>
          )}
        </div>

        {/* People panel */}
        {showPeoplePanel && (
          <div className="w-60 shrink-0 border-l border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 flex flex-col">
            <div className="flex items-center gap-2 px-3 py-2.5 border-b border-zinc-200 dark:border-zinc-800 shrink-0">
              <Users className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
              <span className="text-[13px] font-medium">People</span>
              <span className="ml-auto text-[12px] text-zinc-500 tabular-nums">
                {participants.length}
              </span>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-4 min-h-0">
              <PanelSection label={peopleLabel} rows={people} />
              {bots.length > 0 && <PanelSection label={botsLabel} rows={bots} />}
            </div>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-2 px-4 py-3 border-t border-zinc-200 dark:border-zinc-800 shrink-0">
        <Control Icon={Mic} />
        <Control Icon={Video} />
        <Control Icon={Captions} />
        <Control Icon={MonitorUp} />
        <Control Icon={Hand} />
        <Control Icon={MessageSquare} />
        <Control Icon={MoreVertical} />
        <span className="ml-3 flex items-center justify-center w-14 h-10 rounded-full bg-red-600 text-white">
          <PhoneOff className="w-4 h-4" />
        </span>
      </div>
    </div>
  );
}

function Control({ Icon }: { Icon: typeof Mic }) {
  return (
    <span className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-300">
      <Icon className="w-4 h-4" />
    </span>
  );
}

function PanelSection({ label, rows }: { label: string; rows: Participant[] }) {
  return (
    <div>
      <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 mb-2">
        {label}
      </div>
      <div className="space-y-1">
        {rows.map((p) => (
          <div key={p.name} className="flex items-center gap-2.5 px-1.5 py-1.5 rounded-lg">
            {p.bot ? (
              <span className="w-6 h-6 rounded shrink-0 bg-zinc-100 dark:bg-zinc-800 border border-dashed border-zinc-300 dark:border-zinc-600 flex items-center justify-center">
                <Bot className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
              </span>
            ) : (
              <Avatar name={p.name} color={p.color} size="md" variant="solid" />
            )}

            <span className="min-w-0 flex-1">
              <span className="block text-[12px] truncate">
                {p.name}
                {p.self && <span className="text-zinc-500"> (You)</span>}
              </span>
              {p.note && (
                <span className="block text-[10px] text-zinc-500 truncate">{p.note}</span>
              )}
            </span>

            {!p.bot &&
              (p.muted ? (
                <MicOff className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-600 shrink-0" />
              ) : (
                <Mic className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400 shrink-0" />
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Tile({
  participant: p,
  big = false,
  className,
}: {
  participant: Participant;
  big?: boolean;
  className?: string;
}) {
  const ring = p.speaking ? personStyle(p.color).ring : "";

  if (p.bot) {
    return (
      <div
        className={cn(
          "relative rounded-xl bg-zinc-100 dark:bg-zinc-950 border border-dashed border-zinc-300 dark:border-zinc-700 flex flex-col items-center justify-center gap-2 overflow-hidden min-h-0",
          className
        )}
      >
        <span
          className={cn(
            "rounded-xl bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center text-zinc-500 dark:text-zinc-400",
            big ? "w-16 h-16" : "w-10 h-10"
          )}
        >
          <Bot className={big ? "w-8 h-8" : "w-5 h-5"} />
        </span>
        <span className="flex items-center gap-1.5 text-[11px] text-red-600 dark:text-red-400">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
          {p.note ?? "Recording"}
        </span>
        <span className="absolute bottom-2 left-2 max-w-[85%] truncate rounded bg-black/50 px-1.5 py-0.5 text-[11px] text-zinc-200">
          {p.name}
        </span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative rounded-xl bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center overflow-hidden min-h-0",
        p.speaking && cn("ring-2", ring),
        className
      )}
    >
      <Avatar
        name={p.name}
        color={p.color}
        size={big ? "lg" : "md"}
        variant="solid"
        className={big ? "" : "scale-125"}
      />

      <span className="absolute bottom-2 left-2 max-w-[85%] truncate rounded bg-black/50 px-1.5 py-0.5 text-[11px] text-zinc-200">
        {p.name}
        {p.self && <span className="text-zinc-400"> (You)</span>}
      </span>

      {p.muted && (
        <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/50 flex items-center justify-center">
          <MicOff className="w-3.5 h-3.5 text-zinc-300" />
        </span>
      )}
    </div>
  );
}
