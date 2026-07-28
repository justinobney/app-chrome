import { useState } from "react";
import {
  Play, Check, X, Minus, Loader, ChevronRight, FlaskConical,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { accentClasses, type ChromeAccent } from "../_shared/accent";

/**
 * Eval runner — a pass/fail table for model outputs. The discipline nobody puts
 * on a slide: "building AI into software responsibly means testing it."
 *
 * **A table, not a dashboard.** The registry's `outOfScope` rules out charts;
 * this stays inside that line on purpose — the pass rate is a number and one
 * thin bar, never a graph. Pairs with `pr-diff` / `terminal-command` for the CI
 * aesthetic.
 *
 * The summary counts are **derived from the cases**, the same way `pr-diff`
 * derives its stats — you cannot ship a header that disagrees with the rows.
 */

export type CaseStatus = "pass" | "fail" | "partial" | "running";

export interface EvalCase {
  name: string;
  /** The input under test — truncated in the row, full on expand. */
  input?: string;
  expected?: string;
  got?: string;
  status: CaseStatus;
  /** 0–1 graded score, shown when present. */
  score?: number;
  /** One-line reason, shown on expand. */
  note?: string;
}

export interface EvalRunnerProps {
  suite?: string;
  model?: string;
  cases: EvalCase[];
  /** Wall-clock, e.g. "3.2s". */
  duration?: string;
  showRun?: boolean;
  accent?: ChromeAccent;
  height?: number;
  className?: string;
}

const STATUS_META: Record<CaseStatus, { Icon: typeof Check; cls: string; label: string }> = {
  pass: { Icon: Check, cls: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10", label: "Pass" },
  fail: { Icon: X, cls: "text-red-600 dark:text-red-400 bg-red-500/10", label: "Fail" },
  partial: { Icon: Minus, cls: "text-amber-600 dark:text-amber-400 bg-amber-500/10", label: "Partial" },
  running: { Icon: Loader, cls: "text-muted-foreground bg-muted", label: "Running" },
};

export default function EvalRunner({
  suite = "Eval suite",
  model = "claude-opus-4-8",
  cases,
  duration,
  showRun = true,
  accent = "blue",
  height,
  className,
}: EvalRunnerProps) {
  const a = accentClasses(accent);
  const [open, setOpen] = useState<number | null>(null);

  // Derived — never passed in.
  const total = cases.length;
  const passed = cases.filter((c) => c.status === "pass").length;
  const failed = cases.filter((c) => c.status === "fail").length;
  const partial = cases.filter((c) => c.status === "partial").length;
  const rate = total ? Math.round((passed / total) * 100) : 0;

  return (
    <div
      className={cn(
        "flex flex-col rounded-xl border border-border bg-card overflow-hidden text-foreground",
        className
      )}
      style={height ? { height: `${height}px` } : undefined}
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-border shrink-0">
        <FlaskConical className={cn("w-4 h-4", a.text)} />
        <span className="min-w-0">
          <span className="block text-[14px] font-medium truncate">{suite}</span>
          <span className="block text-[11px] text-muted-foreground font-mono">{model}</span>
        </span>
        {showRun && (
          <span className={cn("ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] text-white", a.solid)}>
            <Play className="w-3.5 h-3.5 fill-current" />
            Run
          </span>
        )}
      </div>

      {/* Summary strip */}
      <div className="flex items-center gap-4 px-4 py-3 border-b border-border shrink-0">
        <div className="flex items-baseline gap-1.5">
          <span className="text-2xl font-semibold tabular-nums">{passed}</span>
          <span className="text-[13px] text-muted-foreground">/ {total} passed</span>
        </div>

        {/* The one bar — a proportion, not a chart */}
        <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden flex max-w-xs">
          <span className="h-full bg-emerald-500" style={{ width: `${(passed / (total || 1)) * 100}%` }} />
          <span className="h-full bg-amber-500" style={{ width: `${(partial / (total || 1)) * 100}%` }} />
          <span className="h-full bg-red-500" style={{ width: `${(failed / (total || 1)) * 100}%` }} />
        </div>

        <span className={cn("text-[15px] font-semibold tabular-nums", rate === 100 ? "text-emerald-600 dark:text-emerald-400" : a.text)}>
          {rate}%
        </span>
        {duration && <span className="text-[12px] text-muted-foreground tabular-nums">{duration}</span>}
      </div>

      {/* Cases */}
      <div className="flex-1 overflow-y-auto min-h-0 divide-y divide-border">
        {cases.map((c, i) => {
          const meta = STATUS_META[c.status];
          const isOpen = open === i;
          const hasDetail = Boolean(c.input || c.expected || c.got || c.note);
          return (
            <div key={i}>
              <button
                type="button"
                onClick={() => hasDetail && setOpen(isOpen ? null : i)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors",
                  hasDetail && "hover:bg-muted/40",
                  !hasDetail && "cursor-default"
                )}
              >
                <ChevronRight
                  className={cn(
                    "w-3.5 h-3.5 text-muted-foreground shrink-0 transition-transform",
                    isOpen && "rotate-90",
                    !hasDetail && "opacity-0"
                  )}
                />
                <span className={cn("w-6 h-6 rounded-md flex items-center justify-center shrink-0", meta.cls)}>
                  <meta.Icon className="w-3.5 h-3.5" />
                </span>
                <span className="flex-1 min-w-0 text-[13px] truncate">{c.name}</span>
                {c.score !== undefined && (
                  <span className="text-[12px] text-muted-foreground font-mono tabular-nums shrink-0">
                    {c.score.toFixed(2)}
                  </span>
                )}
                <span className={cn("text-[11px] font-medium px-1.5 py-0.5 rounded shrink-0", meta.cls)}>
                  {meta.label}
                </span>
              </button>

              {isOpen && hasDetail && (
                <div className="px-4 pb-3 pl-[3.25rem] space-y-2 text-[12px]">
                  {c.input && (
                    <Field label="Input" value={c.input} />
                  )}
                  {c.expected && <Field label="Expected" value={c.expected} tone="emerald" />}
                  {c.got && (
                    <Field label="Got" value={c.got} tone={c.status === "fail" ? "red" : undefined} />
                  )}
                  {c.note && <p className="text-muted-foreground leading-relaxed">{c.note}</p>}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: "emerald" | "red";
}) {
  return (
    <div className="flex gap-2">
      <span className="w-16 shrink-0 text-muted-foreground">{label}</span>
      <span
        className={cn(
          "font-mono leading-relaxed min-w-0 whitespace-pre-wrap",
          tone === "emerald" && "text-emerald-600 dark:text-emerald-400",
          tone === "red" && "text-red-600 dark:text-red-400"
        )}
      >
        {value}
      </span>
    </div>
  );
}
