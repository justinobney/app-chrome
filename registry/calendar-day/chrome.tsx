import { useState } from "react";
import { Calendar, Users, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { accentClasses, type ChromeAccent } from "../_shared/accent";

/**
 * Google Calendar-shaped day view: hour gutter, grid lines, and events
 * positioned and sized by their real times, with a hover detail card.
 *
 * Harvested from workshops-hub `ai-assistant/.../mockups/CalendarMockup.tsx`.
 * That version was not reusable: it imported `mockCalendarEvents` directly
 * rather than taking a prop, chose an event's colour with
 * `event.summary.includes("Acme")`, and mapped attendee emails to display
 * names with a hard-coded `if (a.includes("sarah.chen"))` ladder.
 *
 * Here events come in as a prop, colour is a field, and attendees are already
 * display strings. Times are "HH:mm" (24h) rather than ISO timestamps — no
 * timezone can shift a slide out from under you.
 *
 * See `agenda-list` for the list-shaped sibling.
 */

export type EventColor = "blue" | "purple" | "emerald" | "amber" | "rose" | "neutral";

export interface CalendarEvent {
  id: string;
  /** 24-hour "HH:mm", e.g. "14:00". */
  start: string;
  /** 24-hour "HH:mm". */
  end: string;
  title: string;
  /** Display names, not emails. */
  attendees?: string[];
  description?: string;
  color?: EventColor;
}

export interface CalendarDayProps {
  title?: string;
  /** Right-hand header label, e.g. "Feb 15, 2026". */
  date?: string;
  events: CalendarEvent[];
  /** First hour shown, 24h. */
  dayStart?: number;
  /** Last hour shown, 24h. */
  dayEnd?: number;
  /** Pixels per hour. Drives overall height. */
  hourHeight?: number;
  /** false renders the "not connected" empty state. */
  connected?: boolean;
  emptyText?: string;
  /** Externally driven highlight, for stepping a slide through the day. */
  highlightedId?: string | null;
  onEventHover?: (id: string | null) => void;
  /** Show the hover detail card. */
  showDetailCard?: boolean;
  accent?: ChromeAccent;
  className?: string;
}

const EVENT_STYLE: Record<EventColor, string> = {
  blue: "bg-blue-500/10 border-blue-500/30 hover:bg-blue-500/20 text-blue-600 dark:text-blue-400",
  purple:
    "bg-purple-500/20 border-purple-500/40 hover:bg-purple-500/30 text-purple-600 dark:text-purple-400",
  emerald:
    "bg-emerald-500/10 border-emerald-500/30 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400",
  amber:
    "bg-amber-500/10 border-amber-500/30 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400",
  rose: "bg-rose-500/10 border-rose-500/30 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400",
  neutral: "bg-muted border-border hover:bg-muted/70 text-foreground",
};

/** "14:30" -> 14.5 */
function toDecimalHours(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return (h || 0) + (m || 0) / 60;
}

/** "14:30" -> "2:30 PM" */
export function formatTime(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m ?? 0).padStart(2, "0")} ${suffix}`;
}

function formatHourLabel(hour: number): string {
  if (hour === 0) return "12am";
  if (hour === 12) return "12pm";
  return hour > 12 ? `${hour - 12}pm` : `${hour}am`;
}

export default function CalendarDay({
  title = "Today's Schedule",
  date,
  events,
  dayStart = 8,
  dayEnd = 18,
  hourHeight = 36,
  connected = true,
  emptyText = "Calendar not connected",
  highlightedId,
  onEventHover,
  showDetailCard = true,
  accent = "orange",
  className,
}: CalendarDayProps) {
  const a = accentClasses(accent);
  const [hovered, setHovered] = useState<string | null>(null);

  const slots = Array.from({ length: dayEnd - dayStart + 1 }, (_, i) => dayStart + i);
  const gridHeight = slots.length * hourHeight;

  const enter = (id: string) => {
    setHovered(id);
    onEventHover?.(id);
  };
  const leave = () => {
    setHovered(null);
    onEventHover?.(null);
  };

  return (
    <div
      className={cn("border border-border rounded-lg overflow-hidden bg-card", className)}
    >
      <div className="bg-muted px-4 py-3 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Calendar className={cn("w-4 h-4", a.text)} />
          <span className="font-medium text-sm">{title}</span>
        </div>
        {date && <span className="text-xs text-muted-foreground font-mono">{date}</span>}
      </div>

      <div className="relative overflow-hidden" style={{ height: `${gridHeight}px` }}>
        {!connected ? (
          <div className="absolute inset-0 flex items-center justify-center bg-muted/30">
            <div className="text-center">
              <Calendar className="w-12 h-12 mx-auto mb-3 text-muted-foreground/50" />
              <p className="text-sm text-muted-foreground">{emptyText}</p>
            </div>
          </div>
        ) : (
          <div className="flex h-full">
            {/* Hour gutter */}
            <div className="w-16 flex-shrink-0 border-r border-border">
              {slots.map((hour) => (
                <div
                  key={hour}
                  className="border-b border-border/50 px-2 flex items-start pt-0.5"
                  style={{ height: `${hourHeight}px` }}
                >
                  <span className="text-xs text-muted-foreground">
                    {formatHourLabel(hour)}
                  </span>
                </div>
              ))}
            </div>

            {/* Event column */}
            <div className="flex-1 relative">
              {slots.map((hour) => (
                <div
                  key={hour}
                  className="border-b border-border/30"
                  style={{ height: `${hourHeight}px` }}
                />
              ))}

              {events.map((event) => {
                const top = (toDecimalHours(event.start) - dayStart) * hourHeight;
                const height =
                  (toDecimalHours(event.end) - toDecimalHours(event.start)) * hourHeight;
                const isHot = hovered === event.id || highlightedId === event.id;

                return (
                  <div
                    key={event.id}
                    className={cn(
                      "absolute left-1 right-1 rounded-md px-2 py-1 cursor-pointer border transition-all duration-200",
                      EVENT_STYLE[event.color ?? "blue"],
                      isHot && cn("ring-2 ring-offset-1 ring-offset-background", a.ring)
                    )}
                    style={{
                      top: `${top}px`,
                      height: `${Math.max(height - 4, 24)}px`,
                    }}
                    onMouseEnter={() => enter(event.id)}
                    onMouseLeave={leave}
                  >
                    <p className="text-xs font-medium truncate">{event.title}</p>
                    <p className="text-[10px] text-muted-foreground">
                      {formatTime(event.start)}
                    </p>

                    {showDetailCard && isHot && (
                      <div className="absolute left-full top-0 ml-2 z-10 w-48 p-3 rounded-lg bg-popover border border-border shadow-lg text-foreground">
                        <p className="font-medium text-sm mb-2">{event.title}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                          <Clock className="w-3 h-3 shrink-0" />
                          {formatTime(event.start)} – {formatTime(event.end)}
                        </div>
                        {event.attendees && event.attendees.length > 0 && (
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Users className="w-3 h-3 shrink-0" />
                            {event.attendees.join(", ")}
                          </div>
                        )}
                        {event.description && (
                          <p className="text-xs text-muted-foreground mt-2 pt-2 border-t border-border">
                            {event.description}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
