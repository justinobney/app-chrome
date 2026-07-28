import { useState } from "react";
import {
  Cloud, Folder, FileText, Sheet, Presentation, FileType, Image as ImageIcon,
  LayoutGrid, List as ListIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Google Drive file browser — list or grid.
 *
 * Harvested from workshops-hub
 * `ai-assistant/components/theday/scenes/MemoryIntroScene.tsx`, which rendered
 * two hard-coded lists inline (`messyDriveFiles`, `structuredDriveFiles`) to
 * make a before/after argument.
 *
 * That argument is worth supporting rather than erasing: `depth` gives you the
 * structured/nested version and omitting it gives you the flat mess, from the
 * same component. Render two side by side for the before/after.
 */

export type DriveKind =
  | "folder" | "doc" | "sheet" | "slide" | "pdf" | "image" | "text";

export interface DriveItem {
  id?: string;
  name: string;
  kind: DriveKind;
  /** Indent level for a nested view. Omit for a flat listing. */
  depth?: number;
  /** Right-hand column in list view. */
  modified?: string;
  owner?: string;
  /** Accent the row — "this is the one". */
  highlight?: boolean;
}

export interface GoogleDriveProps {
  title?: string;
  /** Right-hand header label, e.g. "My Drive". */
  location?: string;
  items: DriveItem[];
  /** Uncontrolled initial view. */
  defaultView?: "list" | "grid";
  /** Controlled view. */
  view?: "list" | "grid";
  onViewChange?: (view: "list" | "grid") => void;
  /** Show the list/grid toggle. */
  showViewToggle?: boolean;
  /** Show the Modified column in list view. */
  showModified?: boolean;
  selectedId?: string | null;
  onSelect?: (item: DriveItem) => void;
  /** Scroll cap in px. */
  maxHeight?: number;
  className?: string;
}

const KIND: Record<DriveKind, { Icon: typeof Folder; color: string }> = {
  folder: { Icon: Folder, color: "text-muted-foreground" },
  doc: { Icon: FileText, color: "text-blue-500" },
  sheet: { Icon: Sheet, color: "text-emerald-600" },
  slide: { Icon: Presentation, color: "text-amber-500" },
  pdf: { Icon: FileType, color: "text-red-500" },
  image: { Icon: ImageIcon, color: "text-purple-500" },
  text: { Icon: FileText, color: "text-muted-foreground" },
};

export default function GoogleDrive({
  title = "Google Drive",
  location = "My Drive",
  items,
  defaultView = "list",
  view: controlledView,
  onViewChange,
  showViewToggle = false,
  showModified = false,
  selectedId,
  onSelect,
  maxHeight = 320,
  className,
}: GoogleDriveProps) {
  const [uncontrolled, setUncontrolled] = useState(defaultView);
  const view = controlledView ?? uncontrolled;

  const setView = (next: "list" | "grid") => {
    if (controlledView === undefined) setUncontrolled(next);
    onViewChange?.(next);
  };

  return (
    <div
      className={cn("border border-border rounded-lg overflow-hidden bg-card", className)}
    >
      <div className="px-4 py-3 border-b border-border flex items-center gap-3">
        <Cloud className="w-5 h-5 text-blue-500 shrink-0" />
        <span className="font-medium text-sm">{title}</span>

        <div className="ml-auto flex items-center gap-3">
          {showViewToggle && (
            <div className="flex items-center gap-0.5 rounded-md border border-border p-0.5">
              <button
                type="button"
                onClick={() => setView("list")}
                aria-label="List view"
                className={cn(
                  "p-1 rounded",
                  view === "list" ? "bg-muted text-foreground" : "text-muted-foreground"
                )}
              >
                <ListIcon className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setView("grid")}
                aria-label="Grid view"
                className={cn(
                  "p-1 rounded",
                  view === "grid" ? "bg-muted text-foreground" : "text-muted-foreground"
                )}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
          {location && (
            <span className="text-xs text-muted-foreground">{location}</span>
          )}
        </div>
      </div>

      <div className="overflow-auto" style={{ maxHeight: `${maxHeight}px` }}>
        {view === "list" ? (
          <div className="p-2 space-y-0.5">
            {items.map((item, i) => {
              const { Icon, color } = KIND[item.kind] ?? KIND.text;
              const selected = selectedId != null && item.id === selectedId;
              const interactive = Boolean(onSelect);
              return (
                <div
                  key={item.id ?? i}
                  onClick={() => onSelect?.(item)}
                  role={interactive ? "button" : undefined}
                  tabIndex={interactive ? 0 : undefined}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded transition-colors",
                    interactive && "cursor-pointer",
                    "hover:bg-muted/50",
                    selected && "bg-blue-500/10",
                    item.highlight && "bg-amber-500/10"
                  )}
                  style={{ paddingLeft: `${(item.depth ?? 0) * 16 + 12}px` }}
                >
                  <Icon className={cn("w-4 h-4 shrink-0", color)} />
                  <span className="text-sm truncate">{item.name}</span>
                  {showModified && item.modified && (
                    <span className="ml-auto text-xs text-muted-foreground shrink-0">
                      {item.modified}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-3 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {items.map((item, i) => {
              const { Icon, color } = KIND[item.kind] ?? KIND.text;
              const selected = selectedId != null && item.id === selectedId;
              return (
                <div
                  key={item.id ?? i}
                  onClick={() => onSelect?.(item)}
                  className={cn(
                    "border border-border rounded-lg p-3 transition-colors",
                    onSelect && "cursor-pointer hover:bg-muted/50",
                    selected && "border-blue-500 bg-blue-500/5",
                    item.highlight && "bg-amber-500/10"
                  )}
                >
                  <div className="h-16 rounded bg-muted/60 flex items-center justify-center mb-2">
                    <Icon className={cn("w-7 h-7", color)} />
                  </div>
                  <p className="text-xs truncate">{item.name}</p>
                  {item.modified && (
                    <p className="text-[10px] text-muted-foreground truncate">
                      {item.modified}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
