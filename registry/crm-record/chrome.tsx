import {
  Mail, Phone, Building2, Calendar, StickyNote, ArrowRight, CheckSquare,
  Sparkles, MoreHorizontal, Star, Plus,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { accentClasses, type ChromeAccent } from "../_shared/accent";
import { Avatar, personStyle, type PersonColor } from "../_shared/people";

/**
 * CRM record — the Attio shape: an identity header, a pipeline bar, a
 * properties rail, and an activity timeline. Clean, neutral, AI-native; lean it
 * HubSpot (orange, marketing fields) for a marketer audience by swapping accent
 * and labels, but the default is Attio.
 *
 * **Where the meeting-to-knowledge pipeline actually lands.** `agent-approval`
 * proposes a learning about a person; `notion-workspace` and the Obsidian
 * entries file it as a *note*. This is the *business* home for that fact — the
 * record a founder opens before a call. The timeline is the payoff: entries an
 * automation wrote sit next to the ones a human did.
 *
 * `bySystem` on a timeline entry is a **field, not an inference** — the same
 * discipline as everywhere else here. Nothing decides "this looks automated"
 * from the text.
 */

export interface RecordTag {
  label: string;
  color?: PersonColor;
}

export interface CrmField {
  label: string;
  text?: string;
  tags?: RecordTag[];
  person?: { name: string; color?: PersonColor };
  /** Render the value monospaced — emails, ids, amounts. */
  mono?: boolean;
}

export type TimelineKind = "note" | "email" | "call" | "meeting" | "stage" | "task";

export interface TimelineEntry {
  kind: TimelineKind;
  title: string;
  detail?: string;
  /** Who/what did it, e.g. "Alex Morgan" or "Day-start automation". */
  actor?: string;
  time: string;
  /** Marks the entry as written by an automation/agent — accent dot + chip. */
  bySystem?: boolean;
}

export interface CrmRecordProps {
  name: string;
  company?: string;
  avatarColor?: PersonColor;
  /** Small pill by the name, e.g. "Deal" or "Contact". */
  recordType?: string;
  /** Headline figure, e.g. "$48,000 · Pilot". */
  headline?: string;

  /** Pipeline stages, left to right. */
  stages?: string[];
  /** Index of the current stage. */
  currentStage?: number;

  fields?: CrmField[];
  timeline?: TimelineEntry[];

  accent?: ChromeAccent;
  height?: number;
  className?: string;
}

const KIND_ICON: Record<TimelineKind, typeof Mail> = {
  note: StickyNote,
  email: Mail,
  call: Phone,
  meeting: Calendar,
  stage: ArrowRight,
  task: CheckSquare,
};

export default function CrmRecord({
  name,
  company,
  avatarColor = "violet",
  recordType = "Contact",
  headline,
  stages = [],
  currentStage = 0,
  fields = [],
  timeline = [],
  accent = "blue",
  height = 620,
  className,
}: CrmRecordProps) {
  const a = accentClasses(accent);

  return (
    <div
      className={cn(
        "flex flex-col rounded-xl border border-border bg-card overflow-hidden text-foreground",
        className
      )}
      style={{ height: `${height}px` }}
    >
      {/* Identity header */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-border shrink-0">
        <Avatar name={name} color={avatarColor} size="lg" variant="solid" />
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold truncate">{name}</span>
            <span className="px-1.5 py-0.5 rounded text-[11px] bg-muted text-muted-foreground shrink-0">
              {recordType}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[13px] text-muted-foreground">
            {company && (
              <>
                <Building2 className="w-3.5 h-3.5" />
                <span className="truncate">{company}</span>
              </>
            )}
            {headline && (
              <>
                <span className="text-muted-foreground/40">·</span>
                <span className={cn("font-medium", a.text)}>{headline}</span>
              </>
            )}
          </div>
        </div>
        <div className="ml-auto flex items-center gap-3 text-muted-foreground shrink-0">
          <Star className="w-4 h-4" />
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-[13px] text-foreground">
            <Plus className="w-3.5 h-3.5" />
            Log activity
          </span>
          <MoreHorizontal className="w-4 h-4" />
        </div>
      </div>

      {/* Pipeline */}
      {stages.length > 0 && (
        <div className="flex items-center gap-1 px-5 py-3 border-b border-border shrink-0">
          {stages.map((stage, i) => {
            const done = i < currentStage;
            const here = i === currentStage;
            return (
              <div
                key={stage}
                className={cn(
                  "flex-1 min-w-0 px-2.5 py-1.5 text-[12px] text-center truncate rounded",
                  here && cn(a.solid, "text-white font-medium"),
                  done && cn(a.wash, a.text),
                  !here && !done && "bg-muted/50 text-muted-foreground"
                )}
              >
                {stage}
              </div>
            );
          })}
        </div>
      )}

      <div className="flex flex-1 min-h-0">
        {/* Properties rail */}
        <div className="w-72 shrink-0 border-r border-border overflow-y-auto p-4 space-y-3">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Details
          </div>
          {fields.map((f) => (
            <div key={f.label} className="space-y-1">
              <div className="text-[12px] text-muted-foreground">{f.label}</div>
              <div className="flex flex-wrap items-center gap-1.5">
                {f.person && (
                  <span className="flex items-center gap-1.5 text-[13px]">
                    <Avatar name={f.person.name} color={f.person.color} size="xs" variant="solid" />
                    {f.person.name}
                  </span>
                )}
                {f.tags?.map((t) => {
                  const s = personStyle(t.color);
                  return (
                    <span
                      key={t.label}
                      className={cn("px-1.5 py-0.5 rounded text-[12px]", s.soft, s.text)}
                    >
                      {t.label}
                    </span>
                  );
                })}
                {f.text && (
                  <span className={cn("text-[13px]", f.mono && "font-mono text-[12px]")}>
                    {f.text}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Activity timeline */}
        <div className="flex-1 min-w-0 overflow-y-auto p-5">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-4">
            Activity
          </div>
          <div className="space-y-0">
            {timeline.map((entry, i) => {
              const Icon = KIND_ICON[entry.kind];
              const last = i === timeline.length - 1;
              return (
                <div key={i} className="flex gap-3">
                  {/* Rail */}
                  <div className="flex flex-col items-center shrink-0">
                    <span
                      className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center border",
                        entry.bySystem
                          ? cn(a.wash, a.border, a.text)
                          : "bg-muted border-border text-muted-foreground"
                      )}
                    >
                      {entry.bySystem ? (
                        <Sparkles className="w-3.5 h-3.5" />
                      ) : (
                        <Icon className="w-3.5 h-3.5" />
                      )}
                    </span>
                    {!last && <span className="w-px flex-1 bg-border my-1" />}
                  </div>

                  {/* Body */}
                  <div className={cn("min-w-0 pb-5", last && "pb-0")}>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[13px] font-medium">{entry.title}</span>
                      {entry.bySystem && (
                        <span
                          className={cn(
                            "px-1.5 py-0.5 rounded text-[10px] font-medium",
                            a.wash,
                            a.text
                          )}
                        >
                          Automated
                        </span>
                      )}
                    </div>
                    {entry.detail && (
                      <p className="text-[13px] text-muted-foreground mt-0.5 leading-relaxed">
                        {entry.detail}
                      </p>
                    )}
                    <div className="text-[12px] text-muted-foreground/70 mt-1">
                      {entry.actor && <span>{entry.actor} · </span>}
                      {entry.time}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
