import type { ReactNode } from "react";
import { Star, FolderInput, Cloud } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * The header every Google editor shares: app mark, document title with its
 * three title actions, a menu row, and a toolbar row.
 *
 * `google-docs` and `google-sheets` both use it — the chrome above the content
 * area is nearly identical between them, and duplicating it is how the two
 * would drift apart. Copy this once, then whichever editor you need.
 *
 * Fidelity: `mark` is a plain coloured square with a glyph you supply. Do not
 * substitute a real Google logo.
 */

export type AppMarkColor = "blue" | "green" | "yellow" | "red";

export interface GoogleAppBarProps {
  /** Glyph inside the app mark — a letter or a small icon. */
  mark: ReactNode;
  markColor?: AppMarkColor;
  title: string;
  /** Menu row. Pass `[]` to hide. */
  menus?: string[];
  /** Dimmed text after the title actions, e.g. "All changes saved in Drive". */
  savedNote?: string;
  /** Star / move-to-folder / cloud icons after the title. */
  showTitleActions?: boolean;
  /** The toolbar row. Omit for no toolbar. */
  toolbar?: ReactNode;
  /** Far-right of the title row — collaborator presence chips, Share button. */
  rightSlot?: ReactNode;
  className?: string;
}

const MARK_COLOR: Record<AppMarkColor, string> = {
  blue: "bg-blue-600",
  green: "bg-emerald-600",
  yellow: "bg-amber-500",
  red: "bg-red-600",
};

export const DOCS_MENUS = [
  "File", "Edit", "View", "Insert", "Format", "Tools", "Extensions", "Help",
];

export const SHEETS_MENUS = [
  "File", "Edit", "View", "Insert", "Format", "Data", "Tools", "Extensions", "Help",
];

export default function GoogleAppBar({
  mark,
  markColor = "blue",
  title,
  menus = [],
  savedNote,
  showTitleActions = true,
  toolbar,
  rightSlot,
  className,
}: GoogleAppBarProps) {
  return (
    <div className={cn("bg-card", className)}>
      <div className="flex items-start gap-3 px-4 pt-3">
        <div
          className={cn(
            "w-9 h-9 rounded flex items-center justify-center text-white text-sm font-semibold shrink-0",
            MARK_COLOR[markColor]
          )}
        >
          {mark}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-3">
            <span className="text-lg truncate">{title}</span>
            {showTitleActions && (
              <span className="flex items-center gap-2.5 text-muted-foreground shrink-0">
                <Star className="w-4 h-4" />
                <FolderInput className="w-4 h-4" />
                <Cloud className="w-4 h-4" />
              </span>
            )}
            {savedNote && (
              <span className="text-xs text-muted-foreground shrink-0 hidden sm:inline">
                {savedNote}
              </span>
            )}
          </div>

          {menus.length > 0 && (
            <div className="flex items-center gap-4 mt-0.5 text-sm text-muted-foreground">
              {menus.map((menu) => (
                <span key={menu} className="hover:text-foreground cursor-default">
                  {menu}
                </span>
              ))}
            </div>
          )}
        </div>

        {rightSlot && <div className="ml-auto shrink-0 pt-1">{rightSlot}</div>}
      </div>

      {toolbar && (
        <div className="px-4 pb-2 pt-2">
          <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-muted text-muted-foreground overflow-x-auto">
            {toolbar}
          </div>
        </div>
      )}
    </div>
  );
}

/** Thin vertical rule between toolbar groups. */
export function ToolbarDivider() {
  return <span className="w-px h-5 bg-border mx-1.5 shrink-0" />;
}
