import { Calendar, Clock, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Day agenda as a simple stacked list — the "calendar peek" shell.
 *
 * This is the list-shaped sibling of `calendar-day`, which lays events out on a
 * real time grid. Use this one when the slide needs the events legible at
 * distance; use `calendar-day` when the *shape of the day* is the point.
 *
 * Harvested from workshops-hub `ai-assistant/.../scenes/MorningChaosScene.tsx`.
 */

export type EventColor = "blue" | "purple" | "emerald" | "amber" | "rose" | "neutral";

export interface AgendaEvent {
  id?: string;
  /** Free-form, rendered as-is, e.g. "9:00 AM". */
  time: string;
  title: string;
  color?: EventColor;
  /** Renders dashed with a warning icon — the "what even is this?" event. */
  uncertain?: boolean;
}

export interface AgendaListProps {
  title?: string;
  events: AgendaEvent[];
  /** Small right-hand label in the header, e.g. a date. */
  meta?: string;
  selectedId?: string | null;
  onSelect?: (event: AgendaEvent, index: number) => void;
  className?: string;
}

const BAR: Record<EventColor, string> = {
  blue: "bg-blue-500",
  purple: "bg-purple-500",
  emerald: "bg-emerald-500",
  amber: "bg-amber-500",
  rose: "bg-rose-500",
  neutral: "bg-muted-foreground/50",
};

export default function AgendaList({
  title = "Today's Calendar",
  events,
  meta,
  selectedId,
  onSelect,
  className,
}: AgendaListProps) {
  return (
    <div
      className={cn("border border-border rounded-lg overflow-hidden bg-card", className)}
    >
      <div className="bg-muted px-4 py-3 border-b border-border flex items-center gap-2">
        <Calendar className="w-4 h-4 text-muted-foreground" />
        <span className="font-medium text-sm">{title}</span>
        {meta && (
          <span className="ml-auto text-xs text-muted-foreground font-mono">{meta}</span>
        )}
      </div>

      <div className="p-4 space-y-3">
        {events.map((event, i) => {
          const selected = selectedId != null && event.id === selectedId;
          const interactive = Boolean(onSelect);
          return (
            <div
              key={event.id ?? i}
              onClick={() => onSelect?.(event, i)}
              role={interactive ? "button" : undefined}
              tabIndex={interactive ? 0 : undefined}
              className={cn(
                "flex items-center gap-3 p-3 rounded-lg border transition-colors",
                event.uncertain
                  ? "border-dashed border-muted-foreground/50 bg-muted/30"
                  : "border-border",
                selected && "ring-2 ring-ring",
                interactive && "cursor-pointer hover:bg-muted/40"
              )}
            >
              <div
                className={cn(
                  "w-1 h-10 rounded-full shrink-0",
                  BAR[event.color ?? "neutral"]
                )}
              />
              <div className="min-w-0">
                <p
                  className={cn(
                    "text-sm font-medium truncate",
                    event.uncertain && "text-muted-foreground"
                  )}
                >
                  {event.title}
                </p>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {event.time}
                </p>
              </div>
              {event.uncertain && (
                <AlertCircle className="w-4 h-4 text-amber-500 ml-auto shrink-0" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
