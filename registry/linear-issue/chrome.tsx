import { Circle, CircleDot, CheckCircle2, CircleDashed, SignalHigh, SignalMedium, SignalLow } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Linear issue view: identifier, title, property rail, description, sub-issues.
 *
 * Status and priority are unions rather than free strings, because their icon
 * and colour *are* the information — a "Done" issue that renders grey reads as
 * wrong to anyone who uses Linear, and that undermines the whole mockup.
 */

export type IssueStatus = "backlog" | "todo" | "in-progress" | "done" | "canceled";
export type IssuePriority = "none" | "low" | "medium" | "high" | "urgent";

export interface SubIssue {
  identifier: string;
  title: string;
  status: IssueStatus;
}

export interface IssueLabel {
  name: string;
  color?: "blue" | "purple" | "emerald" | "amber" | "rose" | "neutral";
}

export interface LinearIssueProps {
  /** e.g. "ENG-124". */
  identifier: string;
  title: string;
  status: IssueStatus;
  priority?: IssuePriority;
  assignee?: string;
  labels?: IssueLabel[];
  /** Paragraphs. Blank strings render as spacing. */
  description?: string[];
  subIssues?: SubIssue[];
  project?: string;
  className?: string;
}

const STATUS: Record<IssueStatus, { label: string; Icon: typeof Circle; color: string }> = {
  backlog: { label: "Backlog", Icon: CircleDashed, color: "text-muted-foreground" },
  todo: { label: "Todo", Icon: Circle, color: "text-muted-foreground" },
  "in-progress": { label: "In Progress", Icon: CircleDot, color: "text-amber-500" },
  done: { label: "Done", Icon: CheckCircle2, color: "text-indigo-500" },
  canceled: { label: "Canceled", Icon: Circle, color: "text-muted-foreground/50" },
};

const PRIORITY: Record<IssuePriority, { label: string; Icon: typeof SignalLow | null; color: string }> = {
  none: { label: "No priority", Icon: null, color: "text-muted-foreground" },
  low: { label: "Low", Icon: SignalLow, color: "text-muted-foreground" },
  medium: { label: "Medium", Icon: SignalMedium, color: "text-muted-foreground" },
  high: { label: "High", Icon: SignalHigh, color: "text-amber-500" },
  urgent: { label: "Urgent", Icon: SignalHigh, color: "text-rose-500" },
};

const LABEL_COLOR: Record<NonNullable<IssueLabel["color"]>, string> = {
  blue: "bg-blue-500",
  purple: "bg-purple-500",
  emerald: "bg-emerald-500",
  amber: "bg-amber-500",
  rose: "bg-rose-500",
  neutral: "bg-muted-foreground",
};

export default function LinearIssue({
  identifier,
  title,
  status,
  priority = "none",
  assignee,
  labels = [],
  description = [],
  subIssues = [],
  project,
  className,
}: LinearIssueProps) {
  const s = STATUS[status];
  const p = PRIORITY[priority];
  const doneCount = subIssues.filter((sub) => sub.status === "done").length;

  return (
    <div
      className={cn("border border-border rounded-lg overflow-hidden bg-card", className)}
    >
      {/* Breadcrumb */}
      <div className="px-4 py-2 border-b border-border flex items-center gap-2 text-xs text-muted-foreground">
        <span className="w-4 h-4 rounded bg-indigo-500 text-white flex items-center justify-center text-[9px] font-bold shrink-0">
          L
        </span>
        <span>{identifier.split("-")[0]}</span>
        <span className="opacity-50">›</span>
        <span className="font-medium text-foreground">{identifier}</span>
      </div>

      <div className="flex flex-col md:flex-row">
        {/* Main */}
        <div className="flex-1 min-w-0 p-5">
          <h1 className="text-xl font-medium mb-4">{title}</h1>

          {description.map((para, i) =>
            para ? (
              <p key={i} className="text-sm text-muted-foreground leading-relaxed mb-3">
                {para}
              </p>
            ) : (
              <div key={i} className="h-2" />
            )
          )}

          {subIssues.length > 0 && (
            <div className="mt-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-medium">Sub-issues</span>
                <span className="text-xs text-muted-foreground">
                  {doneCount}/{subIssues.length}
                </span>
                <div className="flex-1 h-1 rounded-full bg-muted overflow-hidden max-w-[120px]">
                  <div
                    className="h-full bg-indigo-500 transition-all"
                    style={{
                      width: `${subIssues.length ? (doneCount / subIssues.length) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>
              <div className="border border-border rounded-md divide-y divide-border">
                {subIssues.map((sub) => {
                  const subStatus = STATUS[sub.status];
                  return (
                    <div key={sub.identifier} className="flex items-center gap-3 px-3 py-2">
                      <subStatus.Icon className={cn("w-3.5 h-3.5 shrink-0", subStatus.color)} />
                      <span className="text-xs text-muted-foreground font-mono shrink-0">
                        {sub.identifier}
                      </span>
                      <span className="text-sm truncate">{sub.title}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Property rail */}
        <div className="w-full md:w-52 shrink-0 border-t md:border-t-0 md:border-l border-border p-4 space-y-4">
          <Property label="Status">
            <s.Icon className={cn("w-3.5 h-3.5 shrink-0", s.color)} />
            <span>{s.label}</span>
          </Property>

          <Property label="Priority">
            {p.Icon ? (
              <p.Icon className={cn("w-3.5 h-3.5 shrink-0", p.color)} />
            ) : (
              <span className="w-3.5 h-3.5 shrink-0 text-muted-foreground">—</span>
            )}
            <span>{p.label}</span>
          </Property>

          {assignee && (
            <Property label="Assignee">
              <span className="w-4 h-4 rounded-full bg-indigo-500 text-white text-[9px] flex items-center justify-center shrink-0">
                {assignee.slice(0, 1).toUpperCase()}
              </span>
              <span className="truncate">{assignee}</span>
            </Property>
          )}

          {project && (
            <Property label="Project">
              <span className="truncate">{project}</span>
            </Property>
          )}

          {labels.length > 0 && (
            <div>
              <div className="text-[11px] text-muted-foreground mb-1.5">Labels</div>
              <div className="flex flex-wrap gap-1.5">
                {labels.map((label) => (
                  <span
                    key={label.name}
                    className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border border-border text-xs"
                  >
                    <span
                      className={cn(
                        "w-2 h-2 rounded-full shrink-0",
                        LABEL_COLOR[label.color ?? "neutral"]
                      )}
                    />
                    {label.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Property({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-[11px] text-muted-foreground mb-1.5">{label}</div>
      <div className="flex items-center gap-2 text-sm">{children}</div>
    </div>
  );
}
