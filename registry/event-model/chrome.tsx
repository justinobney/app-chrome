import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Event Modeling board — the four-lane swimlane grammar (Adam Dymitruk's
 * Event Modeling): **Screens · Commands & automation · Events · Read models**,
 * with time running left to right in command-centred frames.
 *
 * The colours ARE the notation, not decoration: blue = command, amber = event,
 * emerald = read model, violet = automation, cyan = query. Because colour
 * carries meaning here it is driven by each node's `kind` (a structural field),
 * never inferred from its text — and there is no `accent` prop, the same call as
 * `video-call` and `voice-orb`. The one always-amber band behind the Events lane
 * is the ledger line: the recorded facts everything else is a projection of.
 *
 * The interesting gesture is the **cross-highlight**: hover (or click to pin) a
 * card and every node it `connects` to lights up while the rest dims — the
 * command that produced a fact, the read model that consumes it. It answers
 * "what fires what?" in one sweep, the whole reason to put a live board on a
 * slide instead of a screenshot. Edges are explicit data (`connects`), never
 * derived from names.
 *
 * Harvested from silo's studio Event Model board (SB-11,
 * `silo.workspace.views.studio-event-model`) and two Event Model artifacts
 * (the Referral Staffing slice + the Documentation Landscape keystone). This is
 * the board itself; the full studio pairs it with a flow nav and a node
 * inspector — compose those around it, they are not chrome.
 */

export type NodeKind =
  | "screen"
  | "command"
  | "automation"
  | "event"
  | "read-model"
  | "query";

export interface EMNode {
  /** Stable id, shown mono (e.g. "ApproveDeal"). Referenced by `connects`. */
  id: string;
  kind: NodeKind;
  /** Display label; falls back to `id`. */
  label?: string;
  /** 0-based time-frame column. */
  column: number;
  /** Precondition → a "⊘ guard …" chip. */
  guard?: string;
  /** Open question for the SME → a "? …" chip. The board's honest gaps. */
  gap?: string;
  /** Mono payload/schema line, e.g. "{deal-id, amount, term}". */
  schema?: string;
  /** One-line sub note (what a screen reads, a fan-out count). */
  note?: string;
  /** Ids of related nodes — drives the cross-highlight. Explicit, never inferred. */
  connects?: string[];
}

export interface EMFrame {
  /** Column heading, shown under the "tf NN" marker. */
  title: string;
  /** Actor badge, e.g. "Owner" / "System". */
  actor?: string;
}

export interface EMLane {
  /** Which node kinds fall into this lane. */
  kinds: NodeKind[];
  label: string;
  sub: string;
  /** The ledger lane gets the amber band behind it. */
  ledger?: boolean;
}

export interface EventModelProps {
  /** One entry per column, in time order. */
  frames: EMFrame[];
  nodes: EMNode[];
  /** Override the default four lanes (rare). */
  lanes?: EMLane[];
  /** Optional board eyebrow + title header. */
  title?: string;
  eyebrow?: string;
  /** Static emphasis — light these ids without any interaction. Explicit field. */
  highlightIds?: string[];
  /** Initial pinned selection (id). */
  selectedId?: string | null;
  onSelect?: (id: string | null) => void;
  /** Default true: hover-preview + click-to-pin cross-highlight. false freezes it. */
  interactive?: boolean;
  showLegend?: boolean;
  /** Min board width in px — the horizontal-scroll canvas. */
  minWidth?: number;
  className?: string;
}

const DEFAULT_LANES: EMLane[] = [
  { kinds: ["screen", "query"], label: "Screens", sub: "People & entry points" },
  { kinds: ["command", "automation"], label: "Commands & automation", sub: "Intent & policy" },
  { kinds: ["event"], label: "Events", sub: "The ledger — recorded facts", ledger: true },
  { kinds: ["read-model"], label: "Read models", sub: "Useful projections" },
];

/** Static per-kind styling. Written out in full — never built by interpolation. */
const KIND: Record<
  NodeKind,
  { label: string; bar: string; tint: string; eyebrow: string; dot: string }
> = {
  command: {
    label: "Command", bar: "border-t-blue-500",
    tint: "bg-blue-500/10 dark:bg-blue-500/15", eyebrow: "text-blue-600 dark:text-blue-400",
    dot: "bg-blue-500",
  },
  event: {
    label: "Event", bar: "border-t-amber-500",
    tint: "bg-amber-500/10 dark:bg-amber-500/15", eyebrow: "text-amber-600 dark:text-amber-400",
    dot: "bg-amber-500",
  },
  "read-model": {
    label: "Read model", bar: "border-t-emerald-500",
    tint: "bg-emerald-500/10 dark:bg-emerald-500/15", eyebrow: "text-emerald-600 dark:text-emerald-400",
    dot: "bg-emerald-500",
  },
  automation: {
    label: "Automation", bar: "border-t-violet-500",
    tint: "bg-violet-500/10 dark:bg-violet-500/15", eyebrow: "text-violet-600 dark:text-violet-400",
    dot: "bg-violet-500",
  },
  query: {
    label: "Query", bar: "border-t-cyan-500",
    tint: "bg-cyan-500/10 dark:bg-cyan-500/15", eyebrow: "text-cyan-600 dark:text-cyan-400",
    dot: "bg-cyan-500",
  },
  // Screens carry no colour — they are dashed and neutral in the grammar.
  screen: {
    label: "Screen", bar: "", tint: "bg-muted/40",
    eyebrow: "text-muted-foreground", dot: "",
  },
};

const tf = (i: number) => `tf ${String(i + 1).padStart(2, "0")}`;

/** Bidirectional connected set for the pinned/hovered node. */
function connectedTo(nodes: EMNode[], id: string | null): Set<string> {
  if (!id) return new Set();
  const ids = new Set<string>([id]);
  const self = nodes.find((n) => n.id === id);
  self?.connects?.forEach((c) => ids.add(c));
  nodes.forEach((n) => {
    if (n.connects?.includes(id)) ids.add(n.id);
  });
  return ids;
}

export default function EventModel({
  frames,
  nodes,
  lanes = DEFAULT_LANES,
  title,
  eyebrow,
  highlightIds = [],
  selectedId = null,
  onSelect,
  interactive = true,
  showLegend = true,
  minWidth = 940,
  className,
}: EventModelProps) {
  const [pinned, setPinned] = useState<string | null>(selectedId);
  const [hovered, setHovered] = useState<string | null>(null);

  const focus = interactive ? hovered ?? pinned : selectedId;
  const active = connectedTo(nodes, focus);
  const highlight = new Set(highlightIds);
  const hasEmphasis = Boolean(focus) || highlight.size > 0;

  const cols = frames.length;

  const click = (id: string) => {
    if (!interactive) return;
    const next = pinned === id ? null : id;
    setPinned(next);
    onSelect?.(next);
  };

  const renderNode = (n: EMNode) => {
    const style = KIND[n.kind];
    const isScreen = n.kind === "screen";
    const isSelected = focus === n.id;
    const emphasised = focus ? active.has(n.id) : highlight.has(n.id);
    const dim = hasEmphasis && !emphasised && !isSelected;

    return (
      <button
        key={n.id}
        type="button"
        data-node={n.id}
        onClick={() => click(n.id)}
        onMouseEnter={() => interactive && setHovered(n.id)}
        onMouseLeave={() => interactive && setHovered(null)}
        className={cn(
          "flex w-full flex-col gap-1.5 rounded-lg border p-2.5 text-left transition-all duration-150",
          interactive ? "cursor-pointer" : "cursor-default",
          isScreen
            ? "border-dashed border-muted-foreground/40 bg-muted/40"
            : cn("border-border border-t-[3px]", style.bar, style.tint),
          dim && "opacity-40",
          isSelected && "ring-2 ring-ring",
          !isSelected && emphasised && focus && "ring-1 ring-ring/60",
          !isSelected && !focus && highlight.has(n.id) && "ring-1 ring-ring/60",
        )}
      >
        <span
          className={cn(
            "font-mono text-[9.5px] font-semibold uppercase tracking-[0.11em]",
            style.eyebrow,
          )}
        >
          {style.label}
        </span>
        <span className="font-mono text-[13px] font-semibold leading-tight text-foreground break-words">
          {n.label ?? n.id}
        </span>
        {n.note && (
          <span className="text-[11px] leading-snug text-muted-foreground">{n.note}</span>
        )}
        {n.schema && (
          <code className="block break-words rounded border border-border/60 bg-muted/40 px-1.5 py-1 font-mono text-[10px] leading-snug text-muted-foreground">
            {n.schema}
          </code>
        )}
        {n.guard && (
          <span className="inline-flex w-fit items-center gap-1 rounded border border-border bg-muted/60 px-1.5 py-0.5 text-[10px] leading-tight text-muted-foreground">
            <span aria-hidden>⊘</span>
            <span>{n.guard}</span>
          </span>
        )}
        {n.gap && (
          <span className="inline-flex w-fit items-center gap-1 rounded border border-dashed border-rose-500/50 bg-rose-500/10 px-1.5 py-0.5 text-[10px] leading-tight text-rose-600 dark:text-rose-400">
            <span aria-hidden className="font-bold">?</span>
            <span>{n.gap}</span>
          </span>
        )}
      </button>
    );
  };

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-card text-foreground",
        className,
      )}
    >
      {(title || eyebrow) && (
        <header className="border-b border-border px-4 py-3">
          {eyebrow && (
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {eyebrow}
            </p>
          )}
          {title && <p className="mt-0.5 text-base font-semibold tracking-tight">{title}</p>}
        </header>
      )}

      <div className="overflow-x-auto">
        <div
          className="grid"
          style={{
            minWidth,
            gridTemplateColumns: `156px repeat(${cols}, minmax(184px, 1fr))`,
            gridTemplateRows: `auto repeat(${lanes.length}, minmax(96px, auto))`,
          }}
        >
          {/* Ledger band behind the Events lane */}
          {lanes.map((lane, li) =>
            lane.ledger ? (
              <div
                key={`band-${li}`}
                aria-hidden
                className="z-0 border-y border-amber-500/30 bg-amber-500/[0.05]"
                style={{ gridRow: li + 2, gridColumn: "1 / -1" }}
              />
            ) : null,
          )}

          {/* Time header */}
          <div
            className="sticky left-0 z-20 flex items-end border-b border-r border-border bg-card px-3 pb-2 pt-3"
            style={{ gridRow: 1, gridColumn: 1 }}
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Time →
            </span>
          </div>
          {frames.map((f, ci) => (
            <div
              key={`frame-${ci}`}
              className="flex items-start justify-between gap-2 border-b border-border px-3 pb-2 pt-3"
              style={{ gridRow: 1, gridColumn: ci + 2 }}
            >
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                  {tf(ci)}
                </p>
                <p className="mt-0.5 text-[13px] font-semibold leading-tight tracking-tight">
                  {f.title}
                </p>
              </div>
              {f.actor && (
                <span className="shrink-0 rounded-full border border-border bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                  {f.actor}
                </span>
              )}
            </div>
          ))}

          {/* Lanes */}
          {lanes.map((lane, li) => (
            <LaneRow
              key={`lane-${li}`}
              row={li + 2}
              lane={lane}
              cols={cols}
              nodes={nodes}
              renderNode={renderNode}
            />
          ))}
        </div>
      </div>

      {showLegend && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border px-4 py-2.5">
          {(["command", "automation", "event", "read-model", "query"] as NodeKind[]).map((k) => (
            <span key={k} className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <span className={cn("size-2.5 rounded-sm", KIND[k].dot)} />
              {KIND[k].label}
            </span>
          ))}
          <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <span className="size-2.5 rounded-sm border border-dashed border-muted-foreground/60" />
            Screen
          </span>
        </div>
      )}
    </div>
  );
}

function LaneRow({
  row,
  lane,
  cols,
  nodes,
  renderNode,
}: {
  row: number;
  lane: EMLane;
  cols: number;
  nodes: EMNode[];
  renderNode: (n: EMNode) => JSX.Element;
}) {
  return (
    <>
      <div
        className="sticky left-0 z-20 flex flex-col justify-center border-t border-r border-border bg-card px-3 py-3"
        style={{ gridRow: row, gridColumn: 1 }}
      >
        <p className="text-[13px] font-semibold leading-tight tracking-tight">{lane.label}</p>
        <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">{lane.sub}</p>
      </div>
      {Array.from({ length: cols }, (_, ci) => {
        const cell = nodes.filter((n) => lane.kinds.includes(n.kind) && n.column === ci);
        return (
          <div
            key={`${row}-${ci}`}
            className="relative z-10 flex min-w-0 flex-col gap-2 border-l border-t border-border/60 p-2.5"
            style={{ gridRow: row, gridColumn: ci + 2 }}
          >
            {cell.map(renderNode)}
          </div>
        );
      })}
    </>
  );
}
