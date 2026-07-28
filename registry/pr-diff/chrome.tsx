import { GitPullRequest, GitMerge, Check, FileText, Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * GitHub pull-request view: header, stats bar, changed files, optional inline
 * diff, and a checks footer.
 *
 * Harvested from workshops-hub `ai-assisted-coding/.../mockups/PRDiffMockup.tsx`.
 *
 * Theme-aware: GitHub's light UI (its own default) in light mode, the dark
 * theme under `.dark`. Status + diff colours flip weight to stay readable on
 * white.
 *
 * Fixed in harvest:
 *  - `bg-zinc-850` on the stats bar is not a Tailwind colour, so that row was
 *    unstyled. Now `zinc-800`.
 *  - The checks footer hard-coded "24 tests, 0 failures". Now a `checks` prop.
 *  - `stats` was passed by hand and could disagree with `files`. It is now
 *    derived from `files` unless you override it.
 */

export type DiffLineType = "context" | "added" | "removed" | "info";

export interface DiffLine {
  type: DiffLineType;
  content: string;
  oldNumber?: number;
  newNumber?: number;
}

export interface DiffFile {
  path: string;
  additions: number;
  deletions: number;
  lines?: DiffLine[];
}

export type PRStatus = "open" | "merged" | "draft";

export interface PRDiffProps {
  title: string;
  /** Source branch. */
  branch: string;
  /** Target branch. */
  baseBranch?: string;
  files: DiffFile[];
  status?: PRStatus;
  /** Overrides the totals derived from `files`. */
  stats?: { filesChanged: number; additions: number; deletions: number };
  /** Expand the per-file inline diff. Requires `lines` on the files. */
  showFullDiff?: boolean;
  /** Footer text next to the green check. Pass null to hide the footer. */
  checks?: string | null;
  className?: string;
}

const STATUS = {
  open: { Icon: GitPullRequest, color: "text-green-600 dark:text-green-400", bg: "bg-green-500/10" },
  merged: { Icon: GitMerge, color: "text-purple-600 dark:text-purple-400", bg: "bg-purple-500/10" },
  draft: { Icon: GitPullRequest, color: "text-zinc-500 dark:text-gray-400", bg: "bg-gray-500/10" },
} as const;

export default function PRDiff({
  title,
  branch,
  baseBranch = "main",
  files,
  status = "open",
  stats,
  showFullDiff = false,
  checks = "All checks have passed",
  className,
}: PRDiffProps) {
  const { Icon, color, bg } = STATUS[status];

  const totals =
    stats ?? {
      filesChanged: files.length,
      additions: files.reduce((sum, f) => sum + f.additions, 0),
      deletions: files.reduce((sum, f) => sum + f.deletions, 0),
    };

  return (
    <div className={cn("border border-border rounded-lg overflow-hidden", className)}>
      {/* Header */}
      <div className="bg-zinc-100 dark:bg-zinc-800 px-4 py-3 border-b border-zinc-200 dark:border-black/20">
        <div className="flex items-start gap-3">
          <div className={cn("p-2 rounded-lg shrink-0", bg)}>
            <Icon className={cn("w-5 h-5", color)} />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-medium text-zinc-800 dark:text-gray-200">{title}</h3>
            <div className="flex items-center gap-2 mt-1 text-xs text-zinc-500 dark:text-gray-500">
              <span className="px-2 py-0.5 rounded bg-zinc-200 dark:bg-zinc-700 font-mono">{branch}</span>
              <span>→</span>
              <span className="px-2 py-0.5 rounded bg-zinc-200 dark:bg-zinc-700 font-mono">{baseBranch}</span>
            </div>
          </div>
          {status === "merged" && (
            <div className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400 bg-green-500/10 px-2 py-1 rounded shrink-0">
              <Check className="w-3 h-3" />
              <span>Merged</span>
            </div>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="bg-zinc-100 dark:bg-zinc-800 px-4 py-2 border-b border-zinc-200 dark:border-black/20 flex items-center gap-4 text-xs">
        <span className="text-zinc-500 dark:text-gray-400">
          <span className="font-medium text-zinc-700 dark:text-gray-300">{totals.filesChanged}</span> files
          changed
        </span>
        <span className="text-green-600 dark:text-green-400 flex items-center gap-1">
          <Plus className="w-3 h-3" />
          {totals.additions}
        </span>
        <span className="text-red-600 dark:text-red-400 flex items-center gap-1">
          <Minus className="w-3 h-3" />
          {totals.deletions}
        </span>
      </div>

      {/* Files */}
      <div className="bg-white dark:bg-zinc-900 divide-y divide-zinc-200 dark:divide-black/20">
        {files.map((file, idx) => (
          <div key={idx} className="px-4 py-2">
            <div className="flex items-center gap-2 text-sm">
              <FileText className="w-4 h-4 text-zinc-500 dark:text-gray-500 shrink-0" />
              <span className="font-mono text-zinc-700 dark:text-gray-300 truncate">{file.path}</span>
              <span className="text-green-600 dark:text-green-400 text-xs ml-auto">+{file.additions}</span>
              <span className="text-red-600 dark:text-red-400 text-xs">-{file.deletions}</span>
            </div>

            {showFullDiff && file.lines && (
              <div className="mt-2 border border-zinc-200 dark:border-black/30 rounded overflow-hidden">
                <table className="w-full text-xs font-mono">
                  <tbody>
                    {file.lines.map((line, lineIdx) => (
                      <tr
                        key={lineIdx}
                        className={cn(
                          line.type === "added" && "bg-green-500/10",
                          line.type === "removed" && "bg-red-500/10",
                          line.type === "info" && "bg-blue-500/5"
                        )}
                      >
                        <td className="w-10 px-2 text-zinc-400 dark:text-gray-600 text-right select-none border-r border-zinc-200 dark:border-black/30">
                          {line.oldNumber ?? ""}
                        </td>
                        <td className="w-10 px-2 text-zinc-400 dark:text-gray-600 text-right select-none border-r border-zinc-200 dark:border-black/30">
                          {line.newNumber ?? ""}
                        </td>
                        <td className="px-2 py-0.5">
                          <span
                            className={cn(
                              line.type === "added" && "text-green-600 dark:text-green-400",
                              line.type === "removed" && "text-red-600 dark:text-red-400",
                              line.type === "context" && "text-zinc-500 dark:text-gray-400",
                              line.type === "info" && "text-blue-600 dark:text-blue-400"
                            )}
                          >
                            {line.type === "added" && "+ "}
                            {line.type === "removed" && "- "}
                            {line.type === "info" && "@ "}
                            {line.content}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ))}
      </div>

      {checks && (
        <div className="bg-zinc-100 dark:bg-zinc-800 px-4 py-2 border-t border-zinc-200 dark:border-black/20">
          <div className="flex items-center gap-2 text-xs text-green-600 dark:text-green-400">
            <Check className="w-4 h-4" />
            <span>{checks}</span>
          </div>
        </div>
      )}
    </div>
  );
}
