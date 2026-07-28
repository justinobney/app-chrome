import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { accentClasses, type ChromeAccent } from "../_shared/accent";

/**
 * Terminal that tells a story: a typed list of lines revealed on a timer.
 *
 * Harvested from the two `theday/mockups/TerminalMockup.tsx` copies in
 * workshops-hub (programming-llms + ai-assisted-coding). They had diverged on
 * exactly two things — the progress-bar bracket colour (purple vs emerald) and
 * one extra `info` line type. Both are now props/union members.
 *
 * NOT the same component as `terminal-command`, despite sharing a filename in
 * the original tree. This one narrates; that one instructs.
 *
 * Theme-aware: a light terminal in light mode, the classic dark shell under
 * `.dark`. Accent + semantic line colours flip weight to stay readable on both.
 */

export type TerminalLineType =
  | "command"
  | "output"
  | "result"
  | "progress"
  | "success"
  | "error"
  | "info";

export interface TerminalLine {
  type: TerminalLineType;
  /** Used by command / output / success / error / info. */
  text?: string;
  /** `result` only — the left-hand label. */
  label?: string;
  /** `result` only — the right-hand value. */
  value?: string;
  /** `result` only — render in the accent colour. */
  highlight?: boolean;
  /** `progress` only — 0..100. */
  percent?: number;
}

export interface TerminalNarrativeProps {
  /** Title-bar text. */
  title?: string;
  lines: TerminalLine[];
  /** Reveal lines one at a time instead of all at once. */
  animate?: boolean;
  /** Milliseconds between revealed lines. */
  animationDelay?: number;
  accent?: ChromeAccent;
  /** Show the macOS traffic lights. */
  showTrafficLights?: boolean;
  /** Minimum body height in px — keeps slides from reflowing as lines land. */
  minHeight?: number;
  /** Bump to replay the reveal from the top. */
  replayKey?: number;
  className?: string;
}

const PROGRESS_WIDTH = 40;

export default function TerminalNarrative({
  title = "terminal",
  lines,
  animate = false,
  animationDelay = 100,
  accent = "emerald",
  showTrafficLights = true,
  minHeight = 200,
  replayKey = 0,
  className,
}: TerminalNarrativeProps) {
  const accentText = accentClasses(accent).text;
  const [visibleLines, setVisibleLines] = useState(animate ? 0 : lines.length);

  useEffect(() => {
    if (!animate) {
      setVisibleLines(lines.length);
      return;
    }
    setVisibleLines(0);
    let current = 0;
    const interval = window.setInterval(() => {
      current++;
      setVisibleLines(current);
      if (current >= lines.length) clearInterval(interval);
    }, animationDelay);
    return () => clearInterval(interval);
  }, [animate, lines.length, animationDelay, replayKey]);

  const renderLine = (line: TerminalLine, index: number) => {
    switch (line.type) {
      case "command":
        return (
          <div key={index} className="flex items-start gap-2">
            <span className={accentText}>$</span>
            <span className="text-zinc-800 dark:text-gray-200">{line.text}</span>
          </div>
        );
      case "output":
        return (
          <div key={index} className="text-zinc-500 dark:text-gray-400 pl-4">
            {line.text}
          </div>
        );
      case "result":
        return (
          <div
            key={index}
            className={cn(
              "flex items-center justify-between pl-4",
              line.highlight ? accentText : "text-zinc-600 dark:text-gray-300"
            )}
          >
            <span>{line.label}:</span>
            <span className="font-mono font-bold">{line.value}</span>
          </div>
        );
      case "progress": {
        const percent = line.percent ?? 0;
        const filled = Math.round((percent / 100) * PROGRESS_WIDTH);
        return (
          <div key={index} className="text-zinc-500 dark:text-gray-400 pl-4 font-mono">
            <span className={accentText}>[</span>
            <span className={accentText}>{"█".repeat(filled)}</span>
            <span className="text-zinc-300 dark:text-gray-600">{"░".repeat(PROGRESS_WIDTH - filled)}</span>
            <span className={accentText}>]</span>
            <span className="ml-2 text-zinc-600 dark:text-gray-300">{percent}%</span>
          </div>
        );
      }
      case "success":
        return (
          <div key={index} className="text-green-600 dark:text-green-400 pl-4 flex items-center gap-2">
            <span>✓</span>
            <span>{line.text}</span>
          </div>
        );
      case "error":
        return (
          <div key={index} className="text-red-600 dark:text-red-400 pl-4 flex items-center gap-2">
            <span>✗</span>
            <span>{line.text}</span>
          </div>
        );
      case "info":
        return (
          <div key={index} className="text-blue-600 dark:text-blue-400 pl-4 flex items-center gap-2">
            <span>→</span>
            <span>{line.text}</span>
          </div>
        );
    }
  };

  return (
    <div className={cn("border border-border rounded-lg overflow-hidden", className)}>
      <div className="bg-zinc-100 dark:bg-zinc-800 px-4 py-2 border-b border-zinc-200 dark:border-black/20 flex items-center gap-2">
        {showTrafficLights && (
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
        )}
        <span className="text-xs text-zinc-500 dark:text-gray-400 ml-2 font-mono">{title}</span>
      </div>

      <div
        className="bg-white dark:bg-zinc-900 p-4 font-mono text-sm space-y-1"
        style={{ minHeight: `${minHeight}px` }}
      >
        {lines.slice(0, visibleLines).map(renderLine)}
        {visibleLines < lines.length && (
          <span className="inline-block w-2 h-4 bg-zinc-500 dark:bg-gray-400 animate-pulse" />
        )}
      </div>
    </div>
  );
}
