import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";

/**
 * Event Modeling board — the **infinite-canvas / FigJam** rendering.
 *
 * The freeform sibling of `event-model` (which is the dense, structured grid).
 * Same notation, different claim: this is the *episodic* view — the movie, the
 * story everyone can talk about. One `Time →` axis; actor swimlanes above it
 * holding wireframe screens and gear automations; command (blue) and view
 * (green) stickies on the line; events (orange) dropping into context lanes
 * below (Inventory, Auth, Payment, …) with dotted dividers and external-system
 * lanes. Curved connectors do the wiring.
 *
 * As with the grid, **colour is the notation, not decoration** — driven by each
 * node's `kind`, never inferred from text — so there is no `accent` prop. The
 * interaction is the point: hover or click a sticky and its one-hop **slice**
 * lights while the rest greys out (`grayscale`), and if the focused node names a
 * `spec` the matching spec card lights in the legend. That's how you trace one
 * story through a busy board — the whole reason to make it live.
 *
 * Layout is data: every node carries an `x` (canvas px) and a `band` key; the
 * component looks the band's `y` up from `bands`. Positioning is inline style
 * (coordinates can't be Tailwind classes), the same as `vision-detect` and
 * `whiteboard`. The marker font for hand-lettered labels is a system stack
 * (`Bradley Hand`/`Marker Felt`) — no webfont, so it degrades to a cursive off
 * a Mac.
 *
 * Ported from an approved design artifact; grounded in silo's SB-11 studio board
 * and Adam Dymitruk's Event Modeling notation.
 */

const MARKER = '"Bradley Hand","Marker Felt","Comic Sans MS",ui-rounded,cursive';

export type EMKind = "screen" | "command" | "view" | "event" | "external" | "automation";
export type SpecKind = "state-change" | "state-view" | "external-input" | "external-output";

export interface CanvasNode {
  id: string;
  kind: EMKind;
  label?: string;
  /** Canvas x in px (the node's centre). */
  x: number;
  /** Band key — resolved to a y via `bands`. */
  band: string;
  /** External-input stickies show a coordinate pair instead of a label. */
  coord?: [string, string];
  /** Screens render as a bar-chart wireframe when true. */
  chart?: boolean;
  /** Names the spec slice this node anchors — lights the matching legend card. */
  spec?: SpecKind;
  /** One-hop edges for the cross-highlight (or pass `edges` at the top level). */
  connects?: string[];
}

export interface EMBand {
  key: string;
  y: number;
  /** Left swimlane label (hand-lettered). Omit for the command/view row. */
  label?: string;
  /** Event lanes get a dotted divider above them. */
  divider?: boolean;
}

export interface SpecChip {
  kind: EMKind;
  label: string;
}
export interface SpecCard {
  kind: SpecKind;
  title: string;
  /** Given / When / Then rows, each a set of mini stickies. */
  rows: { label: string; chips: SpecChip[] }[];
}

export interface EventModelCanvasProps {
  nodes: CanvasNode[];
  bands: EMBand[];
  /** Explicit edges; falls back to each node's `connects`. */
  edges?: [string, string][];
  /** Canvas dimensions in px (the horizontal-scroll surface). */
  width: number;
  height: number;
  /** Y of the `Time →` axis line. */
  axisY: number;
  axisLabel?: string;
  /** The four-spec legend, in reading order. Omit to hide it. */
  specs?: SpecCard[];
  /** Show the "how to read it" cycle + colour key. */
  showLegend?: boolean;
  /** Default true: hover-preview + click-to-pin slice highlight. false freezes. */
  interactive?: boolean;
  selectedId?: string | null;
  onSelect?: (id: string | null) => void;
  className?: string;
}

/** Solid FigJam sticky fills. Written out — colour is the notation. */
const KIND: Record<EMKind, { fill: string; eyebrow: string }> = {
  command: { fill: "bg-sky-400", eyebrow: "Command" },
  event: { fill: "bg-amber-400", eyebrow: "Event" },
  view: { fill: "bg-lime-400", eyebrow: "View" },
  external: { fill: "bg-orange-400", eyebrow: "External" },
  screen: { fill: "", eyebrow: "Screen" },
  automation: { fill: "", eyebrow: "Automation" },
};

/** Deterministic wonk, -2.5°..2.5°, from the id. Never Math.random in render. */
function rot(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return (h % 100) / 100 * 5 - 2.5;
}

export default function EventModelCanvas({
  nodes,
  bands,
  edges,
  width,
  height,
  axisY,
  axisLabel = "Time →",
  specs,
  showLegend = true,
  interactive = true,
  selectedId = null,
  onSelect,
  className,
}: EventModelCanvasProps) {
  const [pinned, setPinned] = useState<string | null>(selectedId);
  const [hovered, setHovered] = useState<string | null>(null);

  const bandY = useMemo(() => {
    const m: Record<string, number> = {};
    for (const b of bands) m[b.key] = b.y;
    return m;
  }, [bands]);

  const yOf = (n: CanvasNode) => bandY[n.band] ?? 0;

  const allEdges = useMemo<[string, string][]>(
    () => edges ?? nodes.flatMap((n) => (n.connects ?? []).map((t) => [n.id, t] as [string, string])),
    [edges, nodes],
  );

  const pos = useMemo(() => {
    const m: Record<string, { x: number; y: number }> = {};
    for (const n of nodes) m[n.id] = { x: n.x, y: yOf(n) };
    return m;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nodes, bandY]);

  const neighbours = useMemo(() => {
    const m: Record<string, Set<string>> = {};
    const add = (a: string, b: string) => (m[a] = m[a] ?? new Set()).add(b);
    for (const [a, b] of allEdges) {
      add(a, b);
      add(b, a);
    }
    return m;
  }, [allEdges]);

  const focus = interactive ? hovered ?? pinned : selectedId;
  const active = useMemo(() => {
    if (!focus) return null;
    const s = new Set<string>([focus]);
    neighbours[focus]?.forEach((x) => s.add(x));
    return s;
  }, [focus, neighbours]);

  const focusNode = focus ? nodes.find((n) => n.id === focus) : undefined;

  const paths = useMemo(
    () =>
      allEdges
        .map(([a, b], i) => {
          const s = pos[a];
          const t = pos[b];
          if (!s || !t) return null;
          let { x: sx, y: sy } = s;
          let { x: tx, y: ty } = t;
          const dx = tx - sx;
          const dy = ty - sy;
          const len = Math.max(1, Math.hypot(dx, dy));
          const ux = dx / len;
          const uy = dy / len;
          sx += ux * 30;
          sy += uy * 26;
          tx -= ux * 30;
          ty -= uy * 30;
          const my = (sy + ty) / 2;
          const d = `M${sx} ${sy} C ${sx} ${my} ${tx} ${my} ${tx} ${ty}`;
          const lit = Boolean(active && active.has(a) && active.has(b));
          return { key: `${a}-${b}-${i}`, d, lit };
        })
        .filter(Boolean) as { key: string; d: string; lit: boolean }[],
    [allEdges, pos, active],
  );

  const pick = (id: string) => {
    if (!interactive) return;
    const next = pinned === id ? null : id;
    setPinned(next);
    onSelect?.(next);
  };

  const nodeState = (id: string) => {
    if (!active) return "" as const;
    return active.has(id) ? "lit" : "dim";
  };

  return (
    <div className={cn("overflow-hidden rounded-xl border border-border bg-card", className)}>
      <div className="overflow-x-auto">
        <div
          className="relative bg-muted/30"
          onClick={() => {
            if (!interactive) return;
            setPinned(null);
            onSelect?.(null);
          }}
          style={{
            width,
            height,
            backgroundImage: "radial-gradient(rgba(120,130,145,0.28) 1.2px, transparent 1.3px)",
            backgroundSize: "22px 22px",
          }}
        >
          {/* dotted lane dividers + hand-lettered swimlane labels */}
          {bands.map((b) =>
            b.divider ? (
              <div
                key={`div-${b.key}`}
                aria-hidden
                className="absolute left-0 border-t border-dashed border-border"
                style={{ top: b.y - 30, width }}
              />
            ) : null,
          )}
          {bands.map((b) =>
            b.label ? (
              <span
                key={`lbl-${b.key}`}
                className="absolute z-[2] whitespace-nowrap text-[15px] text-muted-foreground"
                style={{ left: 14, top: b.y - 9, fontFamily: MARKER, transform: "rotate(-1deg)" }}
              >
                {b.label}
              </span>
            ) : null,
          )}

          {/* time axis */}
          <div
            aria-hidden
            className="absolute z-[2] h-0.5 bg-muted-foreground/55"
            style={{ left: 24, top: axisY, width: width - 60 }}
          />
          <span
            className="absolute z-[2] text-[16px] text-muted-foreground"
            style={{ left: width - 58, top: axisY - 12, fontFamily: MARKER }}
          >
            {axisLabel}
          </span>

          {/* connectors */}
          <svg
            aria-hidden
            className="pointer-events-none absolute inset-0 z-[3] overflow-visible"
            width={width}
            height={height}
          >
            <defs>
              <marker id="emc-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 1 L9 5 L0 9 z" fill="context-stroke" />
              </marker>
            </defs>
            {paths.map((p) => (
              <path
                key={p.key}
                d={p.d}
                fill="none"
                markerEnd="url(#emc-arrow)"
                className={cn(
                  "transition-[stroke,opacity] duration-200",
                  p.lit
                    ? "stroke-primary [stroke-width:2.2]"
                    : cn("stroke-muted-foreground [stroke-width:1.4]", active ? "opacity-10" : "opacity-50"),
                )}
              />
            ))}
          </svg>

          {/* nodes */}
          {nodes.map((n) => (
            <Node
              key={n.id}
              n={n}
              y={yOf(n)}
              state={nodeState(n.id)}
              interactive={interactive}
              onPick={() => pick(n.id)}
              onHover={(v) => interactive && setHovered(v ? n.id : (h) => (h === n.id ? null : h))}
            />
          ))}

          {/* floating spec tag on the focused node */}
          {focusNode?.spec && specs?.some((s) => s.kind === focusNode.spec) && (
            <span
              className="pointer-events-none absolute z-[9] -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-2.5 py-1 text-[10.5px] font-bold text-primary-foreground shadow-lg"
              style={{ left: focusNode.x, top: yOf(focusNode) - 46 }}
            >
              {specs.find((s) => s.kind === focusNode.spec)?.title}
            </span>
          )}
        </div>
      </div>

      {(showLegend || specs) && (
        <Legend specs={specs} showLegend={showLegend} litSpec={focusNode?.spec} />
      )}
    </div>
  );
}

function Node({
  n,
  y,
  state,
  interactive,
  onPick,
  onHover,
}: {
  n: CanvasNode;
  y: number;
  state: "" | "lit" | "dim";
  interactive: boolean;
  onPick: () => void;
  onHover: (entering: boolean) => void;
}) {
  const base = cn(
    "absolute z-[5] border-0 bg-transparent p-0 text-left transition-[opacity,filter] duration-200",
    interactive ? "cursor-pointer" : "cursor-default",
    state === "dim" && "opacity-30 grayscale",
    state === "lit" && "z-[7]",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  );
  const style = {
    left: n.x,
    top: y,
    transform: `translate(-50%,-50%) rotate(${rot(n.id).toFixed(2)}deg)`,
  } as const;

  const handlers = {
    onClick: (e: React.MouseEvent) => {
      e.stopPropagation();
      onPick();
    },
    onMouseEnter: () => onHover(true),
    onMouseLeave: () => onHover(false),
    onFocus: () => onHover(true),
    onBlur: () => onHover(false),
  };

  if (n.kind === "screen") {
    return (
      <button type="button" className={cn(base, "rounded-lg")} style={style} aria-label={`Screen: ${n.label}`} {...handlers}>
        <div
          className={cn(
            "flex h-[70px] w-24 flex-col gap-[5px] rounded-lg border-[1.6px] border-muted-foreground/70 bg-card px-2 pt-2 shadow-md",
            state === "lit" && "border-primary shadow-lg",
            n.chart && "flex-row items-end gap-1 px-3 pb-3",
          )}
        >
          {n.chart ? (
            [10, 16, 12, 20, 14].map((h, i) => (
              <span key={i} className="w-[11px] rounded-sm bg-sky-400/70" style={{ height: h }} />
            ))
          ) : (
            <>
              <span className="block h-2 rounded-sm bg-muted-foreground/25" />
              <span className="block h-2 w-1/2 rounded-sm bg-muted-foreground/25" />
              <span className="mb-2 mt-auto block h-[11px] w-1/3 rounded-sm bg-sky-400/55" />
            </>
          )}
        </div>
        <span className="absolute left-1/2 top-[76px] -translate-x-1/2 whitespace-nowrap text-center text-[10px] font-semibold text-muted-foreground">
          {n.label}
        </span>
      </button>
    );
  }

  if (n.kind === "automation") {
    return (
      <button type="button" className={base} style={style} aria-label={`Automation: ${n.label}`} {...handlers}>
        <div className="flex flex-col items-center gap-1 text-muted-foreground">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-9 w-9 drop-shadow-sm">
            <circle cx="12" cy="12" r="3.2" />
            <path d="M12 2.6v3M12 18.4v3M2.6 12h3M18.4 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1" />
          </svg>
          <span className="max-w-[120px] text-center text-[10px] font-semibold text-foreground/80">{n.label}</span>
        </div>
      </button>
    );
  }

  // sticky (command / view / event / external)
  const k = KIND[n.kind];
  return (
    <button type="button" className={base} style={style} aria-label={`${k.eyebrow}: ${n.label ?? "GPS update"}`} {...handlers}>
      <div
        className={cn(
          "flex min-h-[42px] flex-col gap-1 rounded p-2 text-slate-900 shadow-md",
          n.kind === "external" ? "w-24" : "w-[104px]",
          k.fill,
          state === "lit" && "shadow-xl",
        )}
      >
        <span className="font-mono text-[8px] font-bold uppercase tracking-[0.09em] text-slate-900/60">
          {n.coord ? "GPS Update" : k.eyebrow}
        </span>
        {n.coord ? (
          <>
            <span className="font-mono text-[9.5px] font-semibold text-slate-900/85">Lat {n.coord[0]}</span>
            <span className="font-mono text-[9.5px] font-semibold text-slate-900/85">Long {n.coord[1]}</span>
          </>
        ) : (
          <span className="text-[12px] font-semibold leading-tight">{n.label}</span>
        )}
      </div>
    </button>
  );
}

const CYCLE: { label: string; cls: string }[] = [
  { label: "UI / API / Job", cls: "bg-card border border-border text-muted-foreground" },
  { label: "Command", cls: "bg-sky-400 text-slate-900" },
  { label: "Event", cls: "bg-amber-400 text-slate-900" },
  { label: "View", cls: "bg-lime-400 text-slate-900" },
];

const KEYS: { label: string; sw: string }[] = [
  { label: "Command — intent", sw: "bg-sky-400" },
  { label: "Event — a recorded fact", sw: "bg-amber-400" },
  { label: "View — informs the user", sw: "bg-lime-400" },
  { label: "Screen", sw: "bg-card border border-muted-foreground" },
  { label: "Automation", sw: "bg-muted-foreground" },
  { label: "External system", sw: "bg-orange-400" },
];

const MINI: Record<EMKind, string> = {
  command: "bg-sky-400", event: "bg-amber-400", view: "bg-lime-400",
  external: "bg-orange-400", screen: "bg-card", automation: "bg-muted",
};

function Legend({ specs, showLegend, litSpec }: { specs?: SpecCard[]; showLegend: boolean; litSpec?: SpecKind }) {
  return (
    <div className="grid gap-6 border-t border-border p-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
      {showLegend && (
        <div>
          <h3 className="mb-3 text-[15px] text-muted-foreground" style={{ fontFamily: MARKER }}>
            How to read it
          </h3>
          <div className="mb-4 flex flex-wrap items-center gap-2 text-xs">
            {CYCLE.map((c, i) => (
              <span key={c.label} className="flex items-center gap-2">
                <span className={cn("rounded px-2 py-1 text-[11px] font-bold", c.cls)}>{c.label}</span>
                {i < CYCLE.length - 1 && <span className="text-muted-foreground/60">→</span>}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
            {KEYS.map((k) => (
              <span key={k.label} className="inline-flex items-center gap-2">
                <span className={cn("h-3 w-4 rounded-sm", k.sw)} />
                {k.label}
              </span>
            ))}
          </div>
        </div>
      )}

      {specs && (
        <div>
          <h3 className="mb-3 text-[15px] text-muted-foreground" style={{ fontFamily: MARKER }}>
            Four specs fall out of it
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {specs.map((s) => (
              <div
                key={s.kind}
                className={cn(
                  "rounded-lg border border-border bg-card p-3 transition-all duration-200",
                  litSpec === s.kind && "border-primary shadow-[0_0_0_3px_hsl(var(--primary)/0.22)]",
                )}
              >
                <p className="mb-2 text-[12.5px] font-bold">{s.title}</p>
                <div className="flex flex-col gap-1.5 text-[11px] text-muted-foreground">
                  {s.rows.map((r, ri) => (
                    <span key={ri} className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[9.5px] font-bold uppercase tracking-wide text-muted-foreground/70">{r.label}</span>
                      {r.chips.map((c, ci) => (
                        <span key={ci} className={cn("rounded px-1.5 py-0.5 text-[10px] font-semibold text-slate-900", MINI[c.kind])}>
                          {c.label}
                        </span>
                      ))}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
