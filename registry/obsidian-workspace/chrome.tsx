import type { ReactNode } from "react";
import { Folder } from "lucide-react";
import { cn } from "@/lib/utils";
import { accentClasses, type ChromeAccent } from "../_shared/accent";

/**
 * Obsidian window: one vault header, a file rail, and a note pane beside it.
 *
 * **A shell, not a third copy of anything.** The rail is `obsidian-vault-tree`
 * with `title={null} frame={false}`; the pane is `obsidian-note` with
 * `frame={false}`. Both keep their own behaviour — the tree's staged reveal and
 * selection, the note's Source/Preview toggle and markdown parser (which has a
 * test file, and is exactly what you do not want to reimplement here).
 *
 * Same move as `browser-window`: the frame knows nothing about what it holds,
 * so a slide can put a graph view or a search panel in either slot.
 */

export interface ObsidianWorkspaceProps {
  /** Window header, e.g. "Vault". Pass null for a headerless frame. */
  title?: string | null;
  /** Right side of the header — a breadcrumb, a count, a control. */
  headerSlot?: ReactNode;
  /** The file rail. */
  sidebar?: ReactNode;
  /** Rail width in px. */
  sidebarWidth?: number;
  /** The note pane. */
  children?: ReactNode;
  /** Fixed height in px. Omit and the window sizes to its content. */
  height?: number;
  accent?: ChromeAccent;
  className?: string;
}

export default function ObsidianWorkspace({
  title = "Vault",
  headerSlot,
  sidebar,
  sidebarWidth = 220,
  children,
  height,
  accent = "orange",
  className,
}: ObsidianWorkspaceProps) {
  const a = accentClasses(accent);

  return (
    <div
      className={cn(
        "flex flex-col bg-card border border-border rounded-lg overflow-hidden",
        className
      )}
      style={height ? { height: `${height}px` } : undefined}
    >
      {title && (
        <div className="flex items-center gap-2 px-4 py-3 bg-muted border-b border-border shrink-0">
          <Folder className={cn("w-4 h-4", a.text)} />
          <span className="font-medium text-sm">{title}</span>
          {headerSlot && <span className="ml-auto">{headerSlot}</span>}
        </div>
      )}

      <div className={cn("flex min-h-0", height ? "flex-1" : "")}>
        {sidebar && (
          <div
            className="shrink-0 border-r border-border overflow-y-auto"
            style={{ width: `${sidebarWidth}px` }}
          >
            {sidebar}
          </div>
        )}
        <div className="flex-1 min-w-0 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
