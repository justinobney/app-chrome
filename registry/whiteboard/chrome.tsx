import {
  MousePointer2, StickyNote, Square, ArrowUpRight, Type, Pencil, Hand, Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Collaborative whiteboard — the FigJam / tldraw shape: sticky notes and shapes
 * on a dotted infinite canvas, a left tool rail, and a named collaborator cursor.
 *
 * The registry had no freeform canvas. Everything is absolutely positioned on a
 * percentage grid, so a slide places notes exactly; an **AI cluster** (`ai:
 * true` notes) is tinted so the slide can show "the model drew this part".
 *
 * Note colour is an explicit field from a fixed sticky palette — never derived.
 */

export type StickyColor = "yellow" | "pink" | "blue" | "green" | "violet" | "gray";

export interface Sticky {
  text: string;
  /** All 0–100, percentage of the canvas. */
  x: number;
  y: number;
  color?: StickyColor;
  /** Slightly larger, heavier — a heading note. */
  lead?: boolean;
  /** Dashed accent ring — part of the AI-generated cluster. */
  ai?: boolean;
}

export interface Connector {
  /** Endpoints as [x,y] percentages. */
  from: [number, number];
  to: [number, number];
}

export interface Cursor {
  name: string;
  x: number;
  y: number;
  color?: StickyColor;
}

export interface WhiteboardProps {
  title?: string;
  stickies?: Sticky[];
  connectors?: Connector[];
  cursors?: Cursor[];
  /** Collaborator avatars in the top bar. */
  collaborators?: { name: string; color?: StickyColor }[];
  height?: number;
  className?: string;
}

const STICKY: Record<StickyColor, { bg: string; outline: string; cursor: string; text: string }> = {
  yellow: { bg: "bg-yellow-200 text-yellow-950", outline: "outline-yellow-500", cursor: "bg-yellow-400", text: "text-yellow-900" },
  pink: { bg: "bg-pink-200 text-pink-950", outline: "outline-pink-500", cursor: "bg-pink-400", text: "text-pink-900" },
  blue: { bg: "bg-blue-200 text-blue-950", outline: "outline-blue-500", cursor: "bg-blue-500", text: "text-blue-900" },
  green: { bg: "bg-emerald-200 text-emerald-950", outline: "outline-emerald-500", cursor: "bg-emerald-500", text: "text-emerald-900" },
  violet: { bg: "bg-violet-200 text-violet-950", outline: "outline-violet-500", cursor: "bg-violet-500", text: "text-violet-900" },
  gray: { bg: "bg-zinc-200 text-zinc-900", outline: "outline-zinc-500", cursor: "bg-zinc-500", text: "text-zinc-700" },
};

const TOOLS = [MousePointer2, Hand, StickyNote, Square, ArrowUpRight, Type, Pencil];

export default function Whiteboard({
  title = "Untitled board",
  stickies = [],
  connectors = [],
  cursors = [],
  collaborators = [],
  height = 560,
  className,
}: WhiteboardProps) {
  return (
    <div
      className={cn(
        "relative flex flex-col rounded-xl border border-border bg-card overflow-hidden",
        className
      )}
      style={{ height: `${height}px` }}
    >
      {/* Top bar */}
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border shrink-0 z-20 bg-card">
        <span className="text-[13px] font-medium">{title}</span>
        <div className="ml-auto flex items-center -space-x-1.5">
          {collaborators.map((c) => (
            <span
              key={c.name}
              title={c.name}
              className={cn(
                "w-6 h-6 rounded-full ring-2 ring-card flex items-center justify-center text-[10px] font-semibold text-white",
                STICKY[c.color ?? "gray"].cursor
              )}
            >
              {c.name.slice(0, 1)}
            </span>
          ))}
        </div>
      </div>

      {/* Canvas */}
      <div className="relative flex-1 min-h-0 overflow-hidden">
        {/* Dot grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            color: "rgba(120,120,120,0.18)",
          }}
        />

        {/* Connectors */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ overflow: "visible" }}>
          {connectors.map((c, i) => (
            <line
              key={i}
              x1={`${c.from[0]}%`}
              y1={`${c.from[1]}%`}
              x2={`${c.to[0]}%`}
              y2={`${c.to[1]}%`}
              stroke="currentColor"
              className="text-zinc-400"
              strokeWidth={2}
              strokeDasharray="4 4"
            />
          ))}
        </svg>

        {/* Left tool rail */}
        <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex flex-col gap-1 rounded-xl border border-border bg-card p-1 shadow-sm">
          {TOOLS.map((Tool, i) => (
            <span
              key={i}
              className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center",
                i === 0 ? "bg-foreground text-background" : "text-muted-foreground"
              )}
            >
              <Tool className="w-4 h-4" />
            </span>
          ))}
        </div>

        {/* Stickies */}
        {stickies.map((s, i) => {
          const c = STICKY[s.color ?? "yellow"];
          return (
            <div
              key={i}
              className={cn(
                "absolute w-32 rounded-md shadow-md px-2.5 py-2 leading-snug -translate-x-1/2 -translate-y-1/2",
                c.bg,
                s.lead ? "text-[13px] font-semibold" : "text-[12px]",
                s.ai && cn("outline outline-2 outline-dashed outline-offset-2", c.outline)
              )}
              style={{ left: `${s.x}%`, top: `${s.y}%` }}
            >
              {s.ai && (
                <Sparkles className={cn("w-3 h-3 mb-1", c.text)} />
              )}
              {s.text}
            </div>
          );
        })}

        {/* Cursors */}
        {cursors.map((cur, i) => {
          const c = STICKY[cur.color ?? "blue"];
          return (
            <div
              key={i}
              className="absolute z-10 flex items-start gap-1 -translate-y-1"
              style={{ left: `${cur.x}%`, top: `${cur.y}%` }}
            >
              <MousePointer2 className={cn("w-4 h-4 fill-current", c.text)} />
              <span className={cn("px-1.5 py-0.5 rounded text-[10px] font-medium text-white", c.cursor)}>
                {cur.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
