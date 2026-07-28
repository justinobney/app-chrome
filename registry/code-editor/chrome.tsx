import { FileText, X, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * VS Code-shaped editor: traffic lights, a tab strip, gutter, and an optional
 * minimap.
 *
 * Harvested from workshops-hub `ai-assisted-coding/.../mockups/EditorMockup.tsx`,
 * which was already the best-shaped mockup in the tree.
 *
 * Theme-aware: VS Code's Light+ palette in light mode, the dark editor under
 * `.dark`. Token + icon colours flip weight so they stay readable on white.
 *
 * Fixed in harvest:
 *  - `bg-zinc-850` is not a Tailwind colour (the zinc scale has no 850), so the
 *    tab strip and minimap were silently unstyled. Now `zinc-800`.
 *  - `line.number` was required on every line; it is now optional and derived
 *    from position, so you only supply it when the numbers are meaningful
 *    (a diff hunk starting at line 240, say).
 */

export type FileIcon = "file" | "markdown" | "typescript" | "json" | "python" | "clojure";

export interface EditorTab {
  name: string;
  active?: boolean;
  /** Unsaved-changes dot. */
  modified?: boolean;
  icon?: FileIcon;
}

export interface EditorLine {
  content: string;
  /** Defaults to 1-based position. Set explicitly for diff hunks. */
  number?: number;
  highlight?: boolean;
  added?: boolean;
  removed?: boolean;
  /** Indent level; each step is 16px. */
  indent?: number;
}

export interface CodeEditorProps {
  /** Title-bar text. */
  title?: string;
  tabs?: EditorTab[];
  lines: EditorLine[];
  showLineNumbers?: boolean;
  showMinimap?: boolean;
  /** Per-tab close affordance. Off by default — it reads as clutter on a slide. */
  showTabClose?: boolean;
  /**
   * Drives the naive token colouring. "markdown" tints headings and bold;
   * "none" renders everything in the base grey.
   */
  language?: "markdown" | "none";
  className?: string;
}

const ICON_COLOR: Record<FileIcon, string> = {
  file: "text-gray-500 dark:text-gray-400",
  markdown: "text-blue-600 dark:text-blue-400",
  typescript: "text-blue-600 dark:text-blue-500",
  json: "text-yellow-600 dark:text-yellow-400",
  python: "text-emerald-600 dark:text-emerald-400",
  clojure: "text-green-600 dark:text-green-400",
};

export default function CodeEditor({
  title = "VS Code",
  tabs = [],
  lines,
  showLineNumbers = true,
  showMinimap = false,
  showTabClose = false,
  language = "markdown",
  className,
}: CodeEditorProps) {
  const tokenClass = (content: string) => {
    if (language === "none") return "text-zinc-700 dark:text-gray-300";
    if (content.startsWith("#")) return "text-blue-600 dark:text-blue-400 font-semibold";
    if (content.startsWith("**")) return "text-amber-600 dark:text-amber-400";
    if (content.startsWith("-")) return "text-zinc-500 dark:text-gray-400";
    if (content.startsWith("//") || content.startsWith(";;"))
      return "text-zinc-400 dark:text-gray-500 italic";
    return "text-zinc-700 dark:text-gray-300";
  };

  return (
    <div className={cn("border border-border rounded-lg overflow-hidden", className)}>
      {/* Title bar */}
      <div className="bg-zinc-100 dark:bg-zinc-800 px-4 py-2 border-b border-zinc-200 dark:border-black/20 flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <span className="text-xs text-zinc-500 dark:text-gray-400 ml-2">{title}</span>
      </div>

      {/* Tab strip */}
      {tabs.length > 0 && (
        <div className="bg-zinc-100 dark:bg-zinc-800 border-b border-zinc-200 dark:border-black/20 flex">
          {tabs.map((tab, idx) => (
            <div
              key={idx}
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 border-r border-zinc-200 dark:border-black/20 text-xs",
                tab.active
                  ? "bg-white dark:bg-zinc-900 text-zinc-800 dark:text-gray-200"
                  : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-gray-500 hover:bg-zinc-200 dark:hover:bg-zinc-700"
              )}
            >
              <FileText className={cn("w-3.5 h-3.5", ICON_COLOR[tab.icon ?? "file"])} />
              <span>{tab.name}</span>
              {tab.modified && <Circle className="w-2 h-2 fill-current text-zinc-800 dark:text-white" />}
              {showTabClose && (
                <X className="w-3 h-3 text-zinc-400 dark:text-gray-500 hover:text-zinc-700 dark:hover:text-gray-300 cursor-pointer" />
              )}
            </div>
          ))}
        </div>
      )}

      {/* Body */}
      <div className="bg-white dark:bg-zinc-900 flex">
        {showLineNumbers && (
          <div className="py-3 px-2 text-right border-r border-zinc-200 dark:border-black/20 select-none">
            {lines.map((line, i) => (
              <div key={i} className="text-xs text-zinc-400 dark:text-gray-600 h-5 leading-5 font-mono">
                {line.number ?? i + 1}
              </div>
            ))}
          </div>
        )}

        <div className="flex-1 py-3 px-4 overflow-x-auto">
          <pre className="font-mono text-sm">
            {lines.map((line, i) => (
              <div
                key={i}
                className={cn(
                  "h-5 leading-5 whitespace-pre",
                  line.highlight && "bg-yellow-500/10 -mx-4 px-4",
                  line.added && "bg-green-500/10 -mx-4 px-4",
                  line.removed && "bg-red-500/10 -mx-4 px-4 line-through"
                )}
                style={{ paddingLeft: (line.indent ?? 0) * 16 }}
              >
                {line.added && <span className="text-green-600 dark:text-green-400 mr-2">+</span>}
                {line.removed && <span className="text-red-600 dark:text-red-400 mr-2">-</span>}
                <span className={tokenClass(line.content)}>{line.content}</span>
              </div>
            ))}
          </pre>
        </div>

        {showMinimap && (
          <div className="w-16 bg-zinc-100 dark:bg-zinc-800 border-l border-zinc-200 dark:border-black/20 p-1">
            <div className="h-full bg-zinc-300/50 dark:bg-zinc-700/50 rounded text-[2px] text-zinc-400 dark:text-gray-600 overflow-hidden">
              {lines.map((line, i) => (
                <div key={i} className="h-[2px] truncate">
                  {line.content}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
