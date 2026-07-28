import { useState } from "react";
import {
  Search, Home, Inbox, Settings, Plus, Trash2, ChevronDown, ChevronRight,
  MoreHorizontal, MessageSquare, Star, PenLine, FileText,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { accentClasses, type ChromeAccent } from "../_shared/accent";
import { Avatar, type PersonColor } from "../_shared/people";

/**
 * Notion workspace — sidebar of nested pages beside a block-editor canvas.
 *
 * The sibling of `obsidian-workspace`, and the differences are the point. Both
 * are "second brain" chrome, but they argue for different models:
 *
 * | | Obsidian | Notion |
 * | --- | --- | --- |
 * | Unit | a file (`.md`) | a page (blocks) |
 * | Identity | filename | emoji + title |
 * | Structure | folders on disk | pages nested in pages |
 * | Metadata | frontmatter you read | properties you fill in |
 * | Data | a table in markdown | an inline database |
 *
 * So the recognisable Notion parts are carried deliberately: emoji page icons
 * everywhere, a properties block under the title, tinted callouts, toggles, an
 * inline database with pill values, and the slash hint. Take those away and it
 * is just a two-pane document app.
 *
 * One entry rather than three, unlike the Obsidian family — there the tree and
 * the note already existed as separately harvested components with their own
 * behaviour. Here nothing pre-existed, and a Notion sidebar is not useful on
 * its own. `showSidebar={false}` gives you just the page.
 */

export type NotionColor =
  | "gray" | "brown" | "orange" | "yellow"
  | "green" | "blue" | "purple" | "pink" | "red";

export interface Tag {
  label: string;
  color?: NotionColor;
}

/** Chip fill for tags, soft fill for callouts. Written out — never built. */
const COLORS: Record<NotionColor, { chip: string; soft: string }> = {
  gray: {
    chip: "bg-zinc-200 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-200",
    soft: "bg-zinc-500/10 border-zinc-500/20",
  },
  brown: {
    chip: "bg-amber-800/20 text-amber-900 dark:bg-amber-900/40 dark:text-amber-200",
    soft: "bg-amber-800/10 border-amber-800/20",
  },
  orange: {
    chip: "bg-orange-200 text-orange-900 dark:bg-orange-500/30 dark:text-orange-200",
    soft: "bg-orange-500/10 border-orange-500/20",
  },
  yellow: {
    chip: "bg-yellow-200 text-yellow-900 dark:bg-yellow-500/30 dark:text-yellow-100",
    soft: "bg-yellow-500/10 border-yellow-500/20",
  },
  green: {
    chip: "bg-emerald-200 text-emerald-900 dark:bg-emerald-500/30 dark:text-emerald-200",
    soft: "bg-emerald-500/10 border-emerald-500/20",
  },
  blue: {
    chip: "bg-blue-200 text-blue-900 dark:bg-blue-500/30 dark:text-blue-200",
    soft: "bg-blue-500/10 border-blue-500/20",
  },
  purple: {
    chip: "bg-purple-200 text-purple-900 dark:bg-purple-500/30 dark:text-purple-200",
    soft: "bg-purple-500/10 border-purple-500/20",
  },
  pink: {
    chip: "bg-pink-200 text-pink-900 dark:bg-pink-500/30 dark:text-pink-200",
    soft: "bg-pink-500/10 border-pink-500/20",
  },
  red: {
    chip: "bg-red-200 text-red-900 dark:bg-red-500/30 dark:text-red-200",
    soft: "bg-red-500/10 border-red-500/20",
  },
};

/** Page covers. A gradient, so there is no image to ship. */
const COVERS: Record<string, string> = {
  sand: "linear-gradient(105deg,#e8d9c5 0%,#d9c2a6 55%,#c9a888 100%)",
  dusk: "linear-gradient(105deg,#4a5b8c 0%,#7b6a9e 55%,#c98fa0 100%)",
  moss: "linear-gradient(105deg,#5c7a5c 0%,#7d9b6f 55%,#b7c894 100%)",
  slate: "linear-gradient(105deg,#3f4756 0%,#5c6577 55%,#8b93a3 100%)",
};

export interface SidebarPage {
  name: string;
  /** Emoji. Falls back to a document glyph. */
  icon?: string;
  /** Indent level; each step is 14px. */
  depth?: number;
  /** `true`/`false` draws a disclosure triangle; omit for a leaf. */
  expanded?: boolean;
  badge?: string;
}

export interface SidebarSection {
  /** Section heading, e.g. "Private". Omit for an unlabelled group. */
  label?: string;
  pages: SidebarPage[];
}

export interface PageProperty {
  label: string;
  /** Plain value. */
  text?: string;
  tags?: Tag[];
  person?: { name: string; color?: PersonColor };
}

export interface TableCell {
  text?: string;
  /** Emoji, for the title column. */
  icon?: string;
  tags?: Tag[];
  muted?: boolean;
}

export interface DatabaseView {
  /** View name above the table, e.g. "All meetings". */
  name?: string;
  columns: string[];
  rows: TableCell[][];
  /** Renders the "+ New" row. */
  showNewRow?: boolean;
}

export interface Block {
  kind:
    | "text" | "h1" | "h2" | "h3" | "bullet" | "numbered"
    | "todo" | "toggle" | "callout" | "quote" | "divider"
    | "database" | "pageLink";
  text?: string;
  /** `todo` starting state. Clicking toggles it unless `interactive` is off. */
  done?: boolean;
  /** `toggle` body, revealed on click. */
  body?: string;
  /** `callout` / `pageLink` emoji. */
  icon?: string;
  /** `callout` tint. */
  color?: NotionColor;
  /** `numbered` marker; defaults to position within the run. */
  number?: number;
  /** `database` only. */
  db?: DatabaseView;
}

export interface NotionWorkspaceProps {
  /** Sidebar workspace switcher. */
  workspace?: string;
  workspaceIcon?: string;
  sections?: SidebarSection[];
  selectedPage?: string;
  onSelectPage?: (page: SidebarPage) => void;

  /** Top-bar trail. The last item is the current page. */
  breadcrumb?: string[];
  editedNote?: string;

  /** Page header. */
  cover?: "sand" | "dusk" | "moss" | "slate";
  icon?: string;
  title: string;
  properties?: PageProperty[];
  blocks?: Block[];
  /** The empty-line affordance under the last block. */
  showSlashHint?: boolean;

  /** Todos and toggles respond to clicks. */
  interactive?: boolean;
  showSidebar?: boolean;
  sidebarWidth?: number;
  accent?: ChromeAccent;
  height?: number;
  className?: string;
}

export default function NotionWorkspace({
  workspace = "Workspace",
  workspaceIcon = "◼︎",
  sections = [],
  selectedPage,
  onSelectPage,
  breadcrumb = [],
  editedNote,
  cover,
  icon,
  title,
  properties = [],
  blocks = [],
  showSlashHint = true,
  interactive = true,
  showSidebar = true,
  sidebarWidth = 240,
  accent = "blue",
  height = 620,
  className,
}: NotionWorkspaceProps) {
  const a = accentClasses(accent);

  /** Todo state is keyed by block index, so a slide can start half-done. */
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [open, setOpen] = useState<Record<number, boolean>>({});

  return (
    <div
      className={cn(
        "flex rounded-lg border border-border bg-card overflow-hidden",
        className
      )}
      style={{ height: `${height}px` }}
    >
      {/* Sidebar */}
      {showSidebar && (
        <div
          className="shrink-0 flex flex-col bg-muted/40 border-r border-border"
          style={{ width: `${sidebarWidth}px` }}
        >
          <div className="flex items-center gap-2 px-3 py-2.5 shrink-0">
            <span className="w-5 h-5 rounded bg-foreground/10 flex items-center justify-center text-[11px] shrink-0">
              {workspaceIcon}
            </span>
            <span className="text-[13px] font-medium truncate">{workspace}</span>
            <ChevronDown className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
            <PenLine className="w-3.5 h-3.5 text-muted-foreground ml-auto shrink-0" />
          </div>

          <div className="px-2 pb-2 space-y-0.5 shrink-0">
            <QuickLink Icon={Search} label="Search" />
            <QuickLink Icon={Home} label="Home" />
            <QuickLink Icon={Inbox} label="Inbox" />
          </div>

          <div className="flex-1 overflow-y-auto px-2 pb-2 min-h-0 space-y-4">
            {sections.map((section, si) => (
              <div key={section.label ?? si}>
                {section.label && (
                  <div className="px-2 pt-1 pb-1 text-[11px] font-medium text-muted-foreground">
                    {section.label}
                  </div>
                )}
                <div className="space-y-0.5">
                  {section.pages.map((page) => {
                    const on = selectedPage === page.name;
                    return (
                      <button
                        key={page.name}
                        type="button"
                        onClick={() => onSelectPage?.(page)}
                        className={cn(
                          "w-full flex items-center gap-1.5 rounded py-1 pr-2 text-left transition-colors",
                          on ? "bg-foreground/[0.07] font-medium" : "hover:bg-foreground/[0.04]"
                        )}
                        style={{ paddingLeft: `${(page.depth ?? 0) * 14 + 6}px` }}
                      >
                        {page.expanded === undefined ? (
                          <span className="w-3.5 shrink-0" />
                        ) : page.expanded ? (
                          <ChevronDown className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                        )}
                        <span className="text-[13px] w-4 text-center shrink-0">
                          {page.icon ?? <FileText className="w-3.5 h-3.5 inline text-muted-foreground" />}
                        </span>
                        <span className="text-[13px] truncate">{page.name}</span>
                        {page.badge && (
                          <span className="ml-auto text-[10px] text-muted-foreground shrink-0">
                            {page.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="px-2 py-2 border-t border-border shrink-0 space-y-0.5">
            <QuickLink Icon={Plus} label="Add a page" />
            <QuickLink Icon={Settings} label="Settings" />
            <QuickLink Icon={Trash2} label="Trash" />
          </div>
        </div>
      )}

      {/* Page */}
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="flex items-center gap-2 px-4 py-2.5 shrink-0">
          <span className="flex items-center gap-1.5 text-[13px] min-w-0">
            {breadcrumb.map((crumb, i) => (
              <span key={crumb} className="flex items-center gap-1.5 min-w-0">
                {i > 0 && <span className="text-muted-foreground/50">/</span>}
                <span
                  className={cn(
                    "truncate",
                    i === breadcrumb.length - 1 ? "" : "text-muted-foreground"
                  )}
                >
                  {crumb}
                </span>
              </span>
            ))}
          </span>

          <span className="ml-auto flex items-center gap-3 text-muted-foreground shrink-0">
            {editedNote && <span className="text-[12px]">{editedNote}</span>}
            <span className={cn("text-[13px]", a.text)}>Share</span>
            <MessageSquare className="w-4 h-4" />
            <Star className="w-4 h-4" />
            <MoreHorizontal className="w-4 h-4" />
          </span>
        </div>

        <div className="flex-1 overflow-y-auto min-h-0">
          {cover && (
            <div className="h-28 w-full" style={{ background: COVERS[cover] }} />
          )}

          <div className={cn("px-14 pb-12", cover ? "pt-0" : "pt-4")}>
            {icon && (
              <div className={cn("text-5xl leading-none", cover ? "-mt-8 mb-3" : "mb-3")}>
                {icon}
              </div>
            )}

            <h1 className="text-[32px] font-bold leading-tight tracking-tight mb-5">
              {title}
            </h1>

            {properties.length > 0 && (
              <div className="space-y-1.5 mb-6">
                {properties.map((p) => (
                  <div key={p.label} className="flex items-start gap-3 text-[13px]">
                    <span className="w-32 shrink-0 text-muted-foreground truncate py-0.5">
                      {p.label}
                    </span>
                    <span className="flex flex-wrap items-center gap-1.5 min-w-0 py-0.5">
                      {p.person && (
                        <span className="flex items-center gap-1.5">
                          <Avatar
                            name={p.person.name}
                            color={p.person.color}
                            size="xs"
                            variant="solid"
                          />
                          {p.person.name}
                        </span>
                      )}
                      {p.tags?.map((t) => (
                        <span
                          key={t.label}
                          className={cn(
                            "px-1.5 py-0.5 rounded text-[12px]",
                            COLORS[t.color ?? "gray"].chip
                          )}
                        >
                          {t.label}
                        </span>
                      ))}
                      {p.text && <span>{p.text}</span>}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="space-y-2">
              {blocks.map((block, i) => (
                <BlockView
                  key={i}
                  block={block}
                  index={i}
                  accent={a.text}
                  checked={checked[i] ?? block.done ?? false}
                  isOpen={open[i] ?? false}
                  onToggleDone={
                    interactive
                      ? () =>
                          setChecked((prev) => ({
                            ...prev,
                            [i]: !(prev[i] ?? block.done ?? false),
                          }))
                      : undefined
                  }
                  onToggleOpen={
                    interactive
                      ? () => setOpen((prev) => ({ ...prev, [i]: !prev[i] }))
                      : undefined
                  }
                />
              ))}

              {showSlashHint && (
                <p className="text-[15px] text-muted-foreground/50 pt-1">
                  Type <span className="font-medium">/</span> for commands
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function QuickLink({ Icon, label }: { Icon: typeof Search; label: string }) {
  return (
    <span className="flex items-center gap-2 px-2 py-1 rounded text-[13px] text-muted-foreground">
      <Icon className="w-3.5 h-3.5 shrink-0" />
      {label}
    </span>
  );
}

function BlockView({
  block, index, accent, checked, isOpen, onToggleDone, onToggleOpen,
}: {
  block: Block;
  index: number;
  accent: string;
  checked: boolean;
  isOpen: boolean;
  onToggleDone?: () => void;
  onToggleOpen?: () => void;
}) {
  switch (block.kind) {
    case "h1":
      return <h2 className="text-2xl font-bold pt-4 pb-0.5">{block.text}</h2>;
    case "h2":
      return <h3 className="text-xl font-semibold pt-3 pb-0.5">{block.text}</h3>;
    case "h3":
      return <h4 className="text-base font-semibold pt-2">{block.text}</h4>;

    case "bullet":
      return (
        <div className="flex gap-2 text-[15px] leading-relaxed">
          <span className="text-foreground/60 select-none">•</span>
          <span>{block.text}</span>
        </div>
      );

    case "numbered":
      return (
        <div className="flex gap-2 text-[15px] leading-relaxed">
          <span className="text-foreground/60 select-none tabular-nums">
            {block.number ?? index + 1}.
          </span>
          <span>{block.text}</span>
        </div>
      );

    case "todo":
      return (
        <button
          type="button"
          onClick={onToggleDone}
          disabled={!onToggleDone}
          className="flex gap-2.5 text-[15px] leading-relaxed text-left w-full disabled:cursor-default"
        >
          <span
            className={cn(
              "mt-1 w-4 h-4 rounded-[3px] border shrink-0 flex items-center justify-center text-[10px] text-white transition-colors",
              checked ? "bg-blue-500 border-blue-500" : "border-foreground/30"
            )}
          >
            {checked && "✓"}
          </span>
          <span className={cn(checked && "line-through text-muted-foreground")}>
            {block.text}
          </span>
        </button>
      );

    case "toggle":
      return (
        <div>
          <button
            type="button"
            onClick={onToggleOpen}
            disabled={!onToggleOpen}
            className="flex gap-2 text-[15px] leading-relaxed text-left w-full disabled:cursor-default"
          >
            <ChevronRight
              className={cn(
                "w-4 h-4 mt-1 shrink-0 text-foreground/60 transition-transform",
                isOpen && "rotate-90"
              )}
            />
            <span className="font-medium">{block.text}</span>
          </button>
          {isOpen && block.body && (
            <p className="text-[15px] leading-relaxed text-muted-foreground pl-6 pt-1">
              {block.body}
            </p>
          )}
        </div>
      );

    case "callout":
      return (
        <div
          className={cn(
            "flex gap-3 rounded-md border px-4 py-3 text-[15px] leading-relaxed",
            COLORS[block.color ?? "gray"].soft
          )}
        >
          <span className="shrink-0">{block.icon ?? "💡"}</span>
          <span>{block.text}</span>
        </div>
      );

    case "quote":
      return (
        <blockquote className="border-l-[3px] border-foreground/70 pl-3.5 text-[15px] leading-relaxed">
          {block.text}
        </blockquote>
      );

    case "divider":
      return <hr className="border-border my-2" />;

    case "pageLink":
      return (
        <div className="flex items-center gap-2 text-[15px] py-0.5">
          <span className="shrink-0">{block.icon ?? "📄"}</span>
          <span className={cn("underline underline-offset-2 decoration-foreground/25", accent)}>
            {block.text}
          </span>
        </div>
      );

    case "database":
      return block.db ? <Database db={block.db} /> : null;

    default:
      return <p className="text-[15px] leading-relaxed">{block.text}</p>;
  }
}

function Database({ db }: { db: DatabaseView }) {
  return (
    <div className="pt-2">
      {db.name && (
        <div className="flex items-center gap-2 pb-1.5">
          <span className="text-[13px] font-medium border-b-2 border-foreground pb-1">
            {db.name}
          </span>
          <Plus className="w-3.5 h-3.5 text-muted-foreground" />
        </div>
      )}

      <div className="border border-border rounded-sm overflow-hidden">
        <div className="flex bg-muted/40 border-b border-border">
          {db.columns.map((col, i) => (
            <div
              key={col}
              className={cn(
                "px-2.5 py-1.5 text-[12px] text-muted-foreground truncate",
                i === 0 ? "flex-[2] min-w-0" : "flex-1 min-w-0 border-l border-border"
              )}
            >
              {col}
            </div>
          ))}
        </div>

        {db.rows.map((row, ri) => (
          <div key={ri} className="flex border-b border-border last:border-b-0">
            {row.map((cell, ci) => (
              <div
                key={ci}
                className={cn(
                  "px-2.5 py-1.5 text-[13px] flex items-center gap-1.5 flex-wrap min-w-0",
                  ci === 0 ? "flex-[2]" : "flex-1 border-l border-border",
                  cell.muted && "text-muted-foreground"
                )}
              >
                {cell.icon && <span className="shrink-0">{cell.icon}</span>}
                {cell.text && <span className="truncate">{cell.text}</span>}
                {cell.tags?.map((t) => (
                  <span
                    key={t.label}
                    className={cn(
                      "px-1.5 py-0.5 rounded text-[11px]",
                      COLORS[t.color ?? "gray"].chip
                    )}
                  >
                    {t.label}
                  </span>
                ))}
              </div>
            ))}
          </div>
        ))}

        {db.showNewRow && (
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 text-[13px] text-muted-foreground">
            <Plus className="w-3.5 h-3.5" />
            New
          </div>
        )}
      </div>
    </div>
  );
}
