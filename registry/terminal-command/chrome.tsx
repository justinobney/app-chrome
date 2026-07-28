import { useState, type ReactNode } from "react";
import { Terminal, Copy, Check, Loader2, CheckCircle2, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { accentClasses, type ChromeAccent } from "../_shared/accent";

/**
 * Terminal that instructs: one command the audience is meant to run, with a
 * copy button, an OS-appropriate prompt, and a run status.
 *
 * Harvested from the two `setup/TerminalMockup.tsx` copies in workshops-hub
 * (ai-assistant + programming-llms), which differed only in accent colour.
 *
 * Sibling to `terminal-narrative` — same name in the original tree, genuinely
 * different component. Reach for this one when the viewer is supposed to *do*
 * something; reach for that one when you're showing them what happened.
 *
 * Theme-aware: a light terminal (Terminal.app "Basic") in light mode, the
 * classic dark shell under `.dark`. Accent + semantic colours flip weight so
 * they stay readable on both grounds.
 */

export type ShellOS = "mac" | "windows" | "linux";
export type CommandStatus = "idle" | "running" | "success" | "error";

export interface TerminalCommandProps {
  title?: string;
  /** The single command line. Also what the copy button puts on the clipboard. */
  command: string;
  /** Lines printed underneath it. */
  output?: string[];
  status?: CommandStatus;
  os?: ShellOS;
  /** Show the copy-to-clipboard button. */
  showCopy?: boolean;
  accent?: ChromeAccent;
  /** Show the macOS traffic lights. */
  showTrafficLights?: boolean;
  minHeight?: number;
  /** Extra content appended inside the terminal body. */
  children?: ReactNode;
  className?: string;
}

const SHELL_PROMPTS: Record<ShellOS, string> = {
  mac: "$",
  windows: "PS>",
  linux: "$",
};

export default function TerminalCommand({
  title = "Terminal",
  command,
  output,
  status = "idle",
  os = "mac",
  showCopy = true,
  accent = "emerald",
  showTrafficLights = true,
  minHeight = 120,
  children,
  className,
}: TerminalCommandProps) {
  const accentText = accentClasses(accent).text;
  const [copied, setCopied] = useState(false);

  const copyCommand = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard is unavailable over plain http:// on some hosts. Fail quiet —
      // the command is still on screen and readable.
    }
  };

  return (
    <div className={cn("border border-border rounded-lg overflow-hidden", className)}>
      <div className="px-4 py-2 border-b border-zinc-200 dark:border-black/20 bg-zinc-100 dark:bg-zinc-900 flex items-center gap-2">
        {showTrafficLights && (
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
        )}
        <div className="flex items-center gap-2 ml-2">
          <Terminal className={cn("w-4 h-4", accentText)} />
          <span className="text-sm font-medium font-mono text-zinc-600 dark:text-zinc-300">{title}</span>
        </div>
        {showCopy && (
          <button
            type="button"
            onClick={copyCommand}
            className="ml-auto flex items-center h-7 px-2 rounded text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors"
          >
            {copied ? (
              <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
            <span className="ml-1 text-xs">{copied ? "Copied" : "Copy"}</span>
          </button>
        )}
      </div>

      <div
        className="p-4 bg-white dark:bg-zinc-900 font-mono text-sm"
        style={{ minHeight: `${minHeight}px` }}
      >
        <div className="flex items-start gap-2">
          <span className={cn(accentText, "select-none")}>{SHELL_PROMPTS[os]}</span>
          <span className="text-zinc-900 dark:text-zinc-100">{command}</span>
        </div>

        {output && output.length > 0 && (
          <div className="mt-3 space-y-0.5">
            {output.map((line, i) => (
              <div key={i} className="text-zinc-500 dark:text-zinc-400">
                {line}
              </div>
            ))}
          </div>
        )}

        {status !== "idle" && (
          <div className="mt-3 flex items-center gap-2 text-xs">
            {status === "running" && (
              <>
                <Loader2 className="w-3 h-3 animate-spin text-amber-600 dark:text-amber-400" />
                <span className="text-amber-600 dark:text-amber-400">Running…</span>
              </>
            )}
            {status === "success" && (
              <>
                <CheckCircle2 className="w-3 h-3 text-green-600 dark:text-green-400" />
                <span className="text-green-600 dark:text-green-400">Success</span>
              </>
            )}
            {status === "error" && (
              <>
                <XCircle className="w-3 h-3 text-red-600 dark:text-red-400" />
                <span className="text-red-600 dark:text-red-400">Error</span>
              </>
            )}
          </div>
        )}

        {children}
      </div>
    </div>
  );
}
