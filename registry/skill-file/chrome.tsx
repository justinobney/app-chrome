import { useState, useRef, type ComponentType } from "react";
import { cn } from "@/lib/utils";

/**
 * Instruction-file viewer with a connected-tools rail.
 *
 * The interesting part is the **bidirectional cross-highlight**: hover a tool in
 * the rail and every instruction line that uses it lights up; hover an
 * instruction line and its tools light up in the rail. It answers "which steps
 * actually touch which integration?" in one gesture — the whole reason to put a
 * file like this on a slide instead of a screenshot.
 *
 * **Deliberately not platform-specific.** It is not Claude Code's `SKILL.md`,
 * not a `.cursorrules`, not an n8n node — no frontmatter block, no product path,
 * no vendor mark. The subject is the *relationship* between steps and the tools
 * they execute, which every one of those formats has. Binding it to one vendor
 * would date it and shrink where it can be used.
 *
 * Harvested from workshops-hub
 * `ai-assistant/components/theday/scenes/RealSystemScene.tsx`.
 *
 * Theme-aware: a light editor surface in light mode, the dark file under
 * `.dark`. Tool colours flip weight to stay readable on white.
 */

export type ToolColor =
  | "blue"
  | "purple"
  | "indigo"
  | "amber"
  | "violet"
  | "pink"
  | "emerald"
  | "rose";

export interface SkillTool {
  /** Stable id referenced by `SkillLine.tools`. */
  key: string;
  label: string;
  color: ToolColor;
  /** Any lucide icon component, e.g. `Calendar`. */
  Icon: ComponentType<{ className?: string }>;
}

export interface SkillLine {
  text: string;
  /** Tool keys this step touches. Drives the cross-highlight. */
  tools?: string[];
  /** `h1` = document title, `h2` = numbered section, omit for a body step. */
  level?: "h1" | "h2";
}

export interface SkillFileProps {
  /** Title-bar text, e.g. "daily-briefing.md". */
  filename: string;
  lines: SkillLine[];
  /** Rail entries. Tools not referenced by any line render dimmed. */
  tools: SkillTool[];
  railLabel?: string;
  showRail?: boolean;
  /** Body height in px. */
  bodyHeight?: number;
  /** Replaces the "N integrations" counter. */
  headerNote?: string;
  className?: string;
}

const TOOL_STYLE: Record<ToolColor, { solid: string; text: string; glow: string }> = {
  blue: { solid: "bg-blue-500", text: "text-blue-600 dark:text-blue-400", glow: "shadow-blue-500/50" },
  purple: { solid: "bg-purple-500", text: "text-purple-600 dark:text-purple-400", glow: "shadow-purple-500/50" },
  indigo: { solid: "bg-indigo-500", text: "text-indigo-600 dark:text-indigo-400", glow: "shadow-indigo-500/50" },
  amber: { solid: "bg-amber-500", text: "text-amber-600 dark:text-amber-400", glow: "shadow-amber-500/50" },
  violet: { solid: "bg-violet-500", text: "text-violet-600 dark:text-violet-400", glow: "shadow-violet-500/50" },
  pink: { solid: "bg-pink-500", text: "text-pink-600 dark:text-pink-400", glow: "shadow-pink-500/50" },
  emerald: { solid: "bg-emerald-500", text: "text-emerald-600 dark:text-emerald-400", glow: "shadow-emerald-500/50" },
  rose: { solid: "bg-rose-500", text: "text-rose-600 dark:text-rose-400", glow: "shadow-rose-500/50" },
};

export default function SkillFile({
  filename,
  lines,
  tools,
  railLabel = "Connected Tools",
  showRail = true,
  bodyHeight = 400,
  headerNote,
  className,
}: SkillFileProps) {
  const [activeTools, setActiveTools] = useState<Set<string>>(new Set());
  const [hoveredLine, setHoveredLine] = useState<number | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);

  /** Tools actually referenced by at least one line. */
  const usedTools = new Set(lines.flatMap((l) => l.tools ?? []));

  const hoverTool = (key: string | null) => {
    setActiveTools(key ? new Set([key]) : new Set());
    setHoveredLine(null);
  };

  const hoverLine = (idx: number | null) => {
    if (idx === null) {
      setActiveTools(new Set());
      setHoveredLine(null);
      return;
    }
    const lineTools = lines[idx]?.tools;
    if (lineTools?.length) {
      setActiveTools(new Set(lineTools));
      setHoveredLine(idx);
    }
  };

  /** Clicking a rail tool scrolls to its first usage. */
  const jumpToTool = (key: string) => {
    const idx = lines.findIndex((l) => l.tools?.includes(key));
    if (idx < 0 || !bodyRef.current) return;
    const el = bodyRef.current.querySelector<HTMLElement>(`[data-line="${idx}"]`);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div
      className={cn(
        "bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700 overflow-hidden shadow-xl",
        className
      )}
    >
      {/* Title bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-zinc-100 dark:bg-zinc-800 border-b border-zinc-200 dark:border-zinc-700">
        <div className="flex items-center gap-4">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/90" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/90" />
            <div className="w-3 h-3 rounded-full bg-green-500/90" />
          </div>
          <code className="text-purple-600 dark:text-purple-400 text-sm font-mono">{filename}</code>
        </div>
        <div className="text-xs text-zinc-500">
          {headerNote ?? `${usedTools.size} integrations`}
        </div>
      </div>

      <div className="flex">
        {/* Tool rail */}
        {showRail && (
          <div className="w-44 shrink-0 border-r border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 p-3">
            <div className="text-[10px] uppercase tracking-wider text-zinc-500 mb-3 px-1">
              {railLabel}
            </div>
            <div className="space-y-1.5">
              {tools.map((tool) => {
                const used = usedTools.has(tool.key);
                const active = activeTools.has(tool.key);
                const style = TOOL_STYLE[tool.color];

                return (
                  <button
                    key={tool.key}
                    type="button"
                    disabled={!used}
                    onClick={() => used && jumpToTool(tool.key)}
                    onMouseEnter={() => used && hoverTool(tool.key)}
                    onMouseLeave={() => hoverTool(null)}
                    className={cn(
                      "w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md transition-all duration-200",
                      used ? "cursor-pointer" : "cursor-default opacity-30",
                      active && used && cn("shadow-lg", style.glow, "bg-black/5 dark:bg-white/10"),
                      !active && used && "hover:bg-black/5 dark:hover:bg-white/5"
                    )}
                  >
                    <div
                      className={cn(
                        "w-7 h-7 rounded flex items-center justify-center transition-all duration-200 shrink-0",
                        active ? style.solid : "bg-zinc-100 dark:bg-zinc-800"
                      )}
                    >
                      <tool.Icon
                        className={cn(
                          "w-4 h-4 transition-colors duration-200",
                          active ? "text-white" : used ? style.text : "text-zinc-400 dark:text-zinc-600"
                        )}
                      />
                    </div>
                    <span
                      className={cn(
                        "text-xs font-medium text-left transition-colors duration-200",
                        active
                          ? "text-zinc-900 dark:text-white"
                          : used
                            ? "text-zinc-600 dark:text-zinc-400"
                            : "text-zinc-400 dark:text-zinc-600"
                      )}
                    >
                      {tool.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Instruction body */}
        <div
          ref={bodyRef}
          className="flex-1 min-w-0 p-4 overflow-y-auto font-mono text-[13px] leading-relaxed"
          style={{ height: `${bodyHeight}px` }}
        >
          {lines.map((line, idx) => {
            const hasTools = Boolean(line.tools?.length);
            const isActive =
              hoveredLine === idx ||
              (hasTools && line.tools!.some((t) => activeTools.has(t)));

            if (!line.text) return <div key={idx} className="h-3" />;

            return (
              <div
                key={idx}
                data-line={idx}
                onMouseEnter={() => hoverLine(idx)}
                onMouseLeave={() => hoverLine(null)}
                className={cn(
                  "px-3 py-1 -mx-3 rounded transition-all duration-150 flex items-center gap-2",
                  line.level === "h1" && "mb-2",
                  line.level === "h2" && "mt-4 mb-1",
                  hasTools && "cursor-pointer",
                  hasTools && (isActive ? "bg-black/[0.06] dark:bg-white/[0.08]" : "bg-black/[0.02] dark:bg-white/[0.02]")
                )}
              >
                <span
                  className={cn(
                    "flex-1 min-w-0",
                    line.level === "h1" && "text-lg font-semibold text-purple-700 dark:text-purple-300",
                    line.level === "h2" && "text-purple-600 dark:text-purple-400",
                    !line.level && (isActive ? "text-zinc-900 dark:text-zinc-100" : "text-zinc-500 dark:text-zinc-400")
                  )}
                >
                  {line.level === "h1" && <span className="text-purple-500">{"# "}</span>}
                  {line.level === "h2" && <span className="text-purple-500">{"## "}</span>}
                  {line.text}
                </span>

                {/* Per-line tool badges */}
                {hasTools && (
                  <span className="flex items-center gap-1 shrink-0">
                    {line.tools!.map((key) => {
                      const tool = tools.find((t) => t.key === key);
                      if (!tool) return null;
                      const style = TOOL_STYLE[tool.color];
                      const on = activeTools.has(key);
                      return (
                        <span
                          key={key}
                          title={tool.label}
                          className={cn(
                            "w-5 h-5 rounded flex items-center justify-center transition-all duration-200",
                            on ? style.solid : "bg-zinc-100 dark:bg-zinc-800"
                          )}
                        >
                          <tool.Icon
                            className={cn("w-3 h-3", on ? "text-white" : style.text)}
                          />
                        </span>
                      );
                    })}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
