import { Folder, FileText, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { accentClasses, type ChromeAccent } from "../_shared/accent";

/**
 * Obsidian vault file tree with a staged reveal — folders and files appear as
 * `stage` advances, for the "your vault grows as the system learns" beat.
 *
 * Harvested from workshops-hub
 * `ai-assistant/components/theday/mockups/ProgressiveVault.tsx`.
 *
 * Pairs with `obsidian-note`: tree on the left, note on the right.
 */

export interface VaultItem {
  /** Folders conventionally end in "/". */
  name: string;
  type: "folder" | "file";
  /** Indent level; each step is 16px. */
  depth: number;
  /** First stage at which this appears. Omit or 0 = always visible. */
  fromStage?: number;
  /** Accent the row — "this is the thing the slide is about". */
  highlight?: boolean;
  /** Small pill after the name, e.g. "NEW". */
  badge?: string;
}

export interface ObsidianVaultTreeProps {
  /** Header text. `null` drops the header — for nesting inside a window that
   *  already has one, e.g. `obsidian-workspace`. */
  title?: string | null;
  /** false drops the border/rounding so it can sit inside another frame. */
  frame?: boolean;
  items: VaultItem[];
  /** Items with `fromStage` <= this are shown. Advance to reveal more. */
  stage?: number;
  selectedName?: string | null;
  onSelect?: (item: VaultItem) => void;
  /** Footer legend. Pass null to hide. */
  legend?: string | null;
  accent?: ChromeAccent;
  className?: string;
}

export default function ObsidianVaultTree({
  title = "Vault",
  frame = true,
  items,
  stage = 0,
  selectedName,
  onSelect,
  legend = "Highlighted = created for you",
  accent = "orange",
  className,
}: ObsidianVaultTreeProps) {
  const a = accentClasses(accent);
  const visible = items.filter((item) => (item.fromStage ?? 0) <= stage);

  return (
    <div
      className={cn(
        "bg-card",
        frame && "border border-border rounded-lg overflow-hidden",
        className
      )}
    >
      {title && (
        <div className="bg-muted px-4 py-3 border-b border-border flex items-center gap-2">
          <Folder className={cn("w-4 h-4", a.text)} />
          <span className="font-medium text-sm">{title}</span>
        </div>
      )}

      <div className="p-4 font-mono text-sm">
        {visible.map((item) => {
          const selected = selectedName === item.name;
          const isFile = item.type === "file";
          const interactive = isFile && Boolean(onSelect);

          return (
            <div
              key={`${item.depth}-${item.name}`}
              onClick={() => interactive && onSelect?.(item)}
              role={interactive ? "button" : undefined}
              tabIndex={interactive ? 0 : undefined}
              className={cn(
                "flex items-center gap-2 py-1 rounded transition-all animate-fade-in",
                interactive && "cursor-pointer hover:bg-muted/50",
                selected && a.wash
              )}
              style={{ paddingLeft: `${item.depth * 16 + 4}px` }}
            >
              {item.type === "folder" ? (
                <Folder className="w-4 h-4 text-muted-foreground shrink-0" />
              ) : (
                <FileText
                  className={cn(
                    "w-4 h-4 shrink-0",
                    item.highlight ? a.text : "text-muted-foreground"
                  )}
                />
              )}
              <span
                className={cn(item.highlight && a.text, selected && "font-medium")}
              >
                {item.name}
              </span>
              {item.highlight && <Sparkles className={cn("w-3 h-3 shrink-0", a.text)} />}
              {item.badge && (
                <span
                  className={cn(
                    "px-1.5 py-0.5 text-[10px] font-medium rounded shrink-0",
                    a.wash,
                    a.text
                  )}
                >
                  {item.badge}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {legend && (
        <div className="px-4 py-2 border-t border-border bg-muted/30">
          <p className="text-xs text-muted-foreground flex items-center gap-2">
            <Sparkles className={cn("w-3 h-3", a.text)} />
            {legend}
          </p>
        </div>
      )}
    </div>
  );
}
