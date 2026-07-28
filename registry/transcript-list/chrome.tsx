import { Mic, Clock, Users, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { accentClasses, type ChromeAccent } from "../_shared/accent";

/**
 * Meeting-recorder recent-recordings list — the Fireflies / Otter / Plaud shape.
 *
 * Harvested from workshops-hub `ai-assistant/.../mockups/TranscriptListMockup.tsx`,
 * which imported `mockTranscripts` directly instead of taking a prop and
 * decided which row was special with `transcript.id === "tr_001"`.
 *
 * Fidelity note: `appName` defaults to a generic placeholder. Name a real
 * product only when the slide is genuinely about that product, and keep the
 * mark generic either way.
 */

export interface TranscriptItem {
  id: string;
  title: string;
  /** Free-form, e.g. "42 min". */
  duration: string;
  attendees: number;
  /** Free-form, e.g. "Today" or "Feb 14". */
  date: string;
  /** Small pill after the title, e.g. "NEW". */
  badge?: string;
  /** Render the title in the accent colour — replaces the id check above. */
  emphasised?: boolean;
}

export interface TranscriptListProps {
  appName?: string;
  /** Right-hand header label. */
  subtitle?: string;
  items: TranscriptItem[];
  /** false renders the "not connected" empty state. */
  connected?: boolean;
  emptyText?: string;
  selectedId?: string | null;
  onSelect?: (item: TranscriptItem) => void;
  accent?: ChromeAccent;
  className?: string;
}

export default function TranscriptList({
  appName = "Meeting Recorder",
  subtitle = "Recent Transcripts",
  items,
  connected = true,
  emptyText = "Transcription not connected",
  selectedId,
  onSelect,
  accent = "purple",
  className,
}: TranscriptListProps) {
  const a = accentClasses(accent);

  return (
    <div
      className={cn("border border-border rounded-lg overflow-hidden bg-card", className)}
    >
      <div className="bg-muted px-4 py-3 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Mic className={cn("w-4 h-4", a.text)} />
          <span className="font-medium text-sm">{appName}</span>
        </div>
        {subtitle && <span className="text-xs text-muted-foreground">{subtitle}</span>}
      </div>

      <div className="divide-y divide-border">
        {!connected ? (
          <div className="p-8 text-center">
            <Mic className="w-12 h-12 mx-auto mb-3 text-muted-foreground/50" />
            <p className="text-sm text-muted-foreground">{emptyText}</p>
          </div>
        ) : (
          items.map((item) => {
            const selected = selectedId === item.id;
            return (
              <div
                key={item.id}
                onClick={() => onSelect?.(item)}
                role={onSelect ? "button" : undefined}
                tabIndex={onSelect ? 0 : undefined}
                className={cn(
                  "p-4 transition-all border-l-2",
                  onSelect && "cursor-pointer hover:bg-muted/50",
                  selected ? cn(a.wash, a.borderL) : "border-l-transparent"
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p
                        className={cn(
                          "font-medium text-sm truncate",
                          item.emphasised && a.text
                        )}
                      >
                        {item.title}
                      </p>
                      {item.badge && (
                        <span
                          className={cn(
                            "px-1.5 py-0.5 text-[10px] font-medium rounded shrink-0",
                            a.wash,
                            a.text
                          )}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {item.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {item.attendees}
                      </span>
                      <span>{item.date}</span>
                    </div>
                  </div>
                  <ChevronRight
                    className={cn(
                      "w-4 h-4 text-muted-foreground transition-transform shrink-0",
                      selected && cn(a.text, "rotate-90")
                    )}
                  />
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
