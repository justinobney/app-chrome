import { useState } from "react";
import { Check, CircleCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { accentClasses, type ChromeAccent } from "../_shared/accent";

/**
 * Agent CLI paused at a confirmation gate — the Claude Code shape: narration,
 * then a stack of proposals, then one thing waiting on a human.
 *
 * **The gate is the component.** `terminal-narrative` can print anything an
 * agent says, but it cannot show the agent *stopping to ask*, and that pause is
 * the whole argument in a slide about agents touching real files. One card is
 * live, the rest are queued behind it, and nothing moves until someone answers.
 *
 * Not Claude-specific: `title` and `accent` make it Codex, Cursor or any other
 * agent CLI. It files under Anthropic because that is where a slide author
 * looks for it.
 *
 * Theme-aware: a light terminal panel in light mode, the dark CLI under `.dark`.
 * The accent + subject colours flip weight to stay readable on both grounds.
 */

export type ProposalState = "queued" | "awaiting" | "accepted" | "rejected";

/** Colours the subject line. A field, never inferred from the name. */
export type SubjectKind = "person" | "org" | "project" | "none";

export interface Proposal {
  /** What the claim attaches to, e.g. "Sarah Chen". */
  subject: string;
  kind?: SubjectKind;
  /** The claim itself. Rendered in quotes. */
  claim: string;
  /** Only used when `interactive` is false — otherwise the cursor decides. */
  state?: ProposalState;
  /** The prompt on the live card. `[y/n]` is appended. */
  question?: string;
  /** Overrides the state's default right-hand label. */
  statusLabel?: string;
}

export interface AgentApprovalProps {
  title?: string;
  /** Prompt glyph before the title. Pass null to drop it. */
  glyph?: string | null;
  /** Narration above the cards. Plain mono lines. */
  lines?: string[];
  /** Line introducing the stack, e.g. "Found 3 learnings to confirm:". */
  heading?: string;
  proposals: Proposal[];
  /**
   * Let the frame run its own cursor: confirming accepts the live card and
   * promotes the next one. Set false to drive every card's `state` yourself.
   */
  interactive?: boolean;
  /** Defaults to `Yes, add to <subject>`. */
  confirmLabel?: string;
  /** Ghost action beside confirm. Pass null to hide. */
  denyLabel?: string | null;
  /** Footer line once nothing is left to answer. */
  doneLabel?: string;
  accent?: ChromeAccent;
  showTrafficLights?: boolean;
  minHeight?: number;
  className?: string;
}

const SUBJECT: Record<SubjectKind, string> = {
  person: "text-blue-600 dark:text-blue-400",
  org: "text-purple-600 dark:text-purple-400",
  project: "text-amber-600 dark:text-amber-400",
  none: "text-zinc-800 dark:text-zinc-200",
};

const STATUS: Record<ProposalState, string> = {
  queued: "",
  awaiting: "awaiting confirmation",
  accepted: "added",
  rejected: "skipped",
};

export default function AgentApproval({
  title = "Claude Code",
  glyph = ">_",
  lines = [],
  heading,
  proposals,
  interactive = true,
  confirmLabel,
  denyLabel = "Skip",
  doneLabel,
  accent = "orange",
  showTrafficLights = true,
  minHeight = 280,
  className,
}: AgentApprovalProps) {
  const a = accentClasses(accent);
  const accentText = a.text;

  /** Where the gate starts: the first card the caller marked awaiting. */
  const start = Math.max(
    0,
    proposals.findIndex((p) => p.state === "awaiting")
  );
  const [answers, setAnswers] = useState<ProposalState[]>([]);

  const cursor = start + answers.length;

  const stateOf = (p: Proposal, i: number): ProposalState => {
    if (!interactive) return p.state ?? "queued";
    if (i < start) return p.state ?? "accepted";
    if (i < cursor) return answers[i - start] ?? "accepted";
    if (i === cursor) return "awaiting";
    return "queued";
  };

  const states = proposals.map(stateOf);

  /** The card the gate is waiting on — the cursor when it runs itself, the
   *  caller's own `awaiting` card when it doesn't. */
  const liveIndex = states.findIndex((s) => s === "awaiting");
  const live = liveIndex >= 0 ? proposals[liveIndex] : undefined;

  const answer = (verdict: ProposalState) => setAnswers((prev) => [...prev, verdict]);

  const resolved = states.filter((s) => s === "accepted" || s === "rejected").length;

  return (
    <div
      className={cn(
        "rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-xl",
        className
      )}
    >
      {/* Title bar — glyph left, traffic lights right, the agent-CLI look */}
      <div className="flex items-center gap-2.5 px-4 py-3 bg-zinc-100 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">
        {glyph && <span className="font-mono text-sm text-emerald-600 dark:text-emerald-400">{glyph}</span>}
        <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{title}</span>
        {showTrafficLights && (
          <span className="ml-auto flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/90" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/90" />
            <span className="w-3 h-3 rounded-full bg-green-500/90" />
          </span>
        )}
      </div>

      {/* Body */}
      <div
        className="px-4 py-4 font-mono text-[13px] leading-relaxed"
        style={{ minHeight: `${minHeight}px` }}
      >
        {lines.length > 0 && (
          <div className="space-y-0.5 mb-4">
            {lines.map((line, i) => (
              <div key={i} className="text-zinc-500">
                {line}
              </div>
            ))}
          </div>
        )}

        {heading && <div className="text-zinc-600 dark:text-zinc-300 mb-3">{heading}</div>}

        <div className="space-y-2.5">
          {proposals.map((p, i) => {
            const state = states[i]!;
            const label = p.statusLabel ?? STATUS[state];

            return (
              <div
                key={`${p.subject}-${i}`}
                className={cn(
                  "border-l-2 rounded-r px-4 py-3 transition-colors",
                  state === "awaiting" && cn(a.borderL, a.wash),
                  state === "accepted" && "border-l-emerald-500/70 bg-emerald-500/[0.06]",
                  state === "rejected" && "border-l-zinc-300 dark:border-l-zinc-700 bg-black/[0.02] dark:bg-white/[0.02] opacity-50",
                  state === "queued" && "border-l-zinc-300 dark:border-l-zinc-700 bg-black/[0.02] dark:bg-white/[0.02]"
                )}
              >
                <div className="flex items-baseline gap-3">
                  <span className={cn("font-medium", SUBJECT[p.kind ?? "none"])}>
                    {p.subject}
                  </span>
                  {label && (
                    <span
                      className={cn(
                        "ml-auto text-[12px] shrink-0",
                        state === "awaiting" && accentText,
                        state === "accepted" && "text-emerald-600 dark:text-emerald-400",
                        (state === "queued" || state === "rejected") && "text-zinc-400 dark:text-zinc-600"
                      )}
                    >
                      {label}
                    </span>
                  )}
                </div>

                <p
                  className={cn(
                    "mt-1",
                    state === "awaiting" ? "text-zinc-800 dark:text-zinc-200" : "text-zinc-500"
                  )}
                >
                  &ldquo;{p.claim}&rdquo;
                </p>

                {state === "awaiting" && p.question && (
                  <p className={cn("mt-2", accentText)}>
                    ? {p.question} <span className="text-zinc-500">[y/n]</span>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Gate */}
      <div className="px-4 pb-4">
        {live ? (
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => interactive && answer("accepted")}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-white font-medium transition-opacity hover:opacity-90",
                a.solid
              )}
            >
              <CircleCheck className="w-4 h-4" />
              {confirmLabel ?? `Yes, add to ${live.subject}`}
            </button>
            {denyLabel && (
              <button
                type="button"
                onClick={() => interactive && answer("rejected")}
                className="px-4 py-3 rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors"
              >
                {denyLabel}
              </button>
            )}
          </div>
        ) : (
          <div className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-black/[0.03] dark:bg-white/[0.03] text-zinc-500 dark:text-zinc-400 text-sm">
            <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            {doneLabel ?? `${resolved} of ${proposals.length} confirmed`}
          </div>
        )}
      </div>
    </div>
  );
}
