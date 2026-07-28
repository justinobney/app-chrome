import {
  Search, Undo2, Redo2, Printer, Paintbrush, ChevronDown,
  Bold, Italic, Underline, AlignLeft, List, ListOrdered, Link2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import GoogleAppBar, { DOCS_MENUS, ToolbarDivider } from "../_shared/googleAppBar";

/**
 * Google Docs: app bar, formatting toolbar, ruler, and a white page.
 *
 * Content is a block list rather than raw markdown — a Docs page is
 * WYSIWYG, so there is no source view to keep in sync (unlike `obsidian-note`,
 * where the markdown *is* the artefact and drives both views).
 *
 * Presence chips are the cheapest signal that a document is collaborative,
 * which is usually why Docs is on the slide at all.
 */

export type DocBlockType = "title" | "h1" | "h2" | "p" | "bullet" | "numbered" | "spacer";

export interface DocBlock {
  type: DocBlockType;
  text?: string;
  /** Accent the block as a tracked change / AI suggestion. */
  suggested?: boolean;
}

export interface Collaborator {
  /** One or two letters. */
  initials: string;
  color?: "blue" | "emerald" | "amber" | "rose" | "purple";
}

export interface GoogleDocsProps {
  title?: string;
  savedNote?: string;
  blocks: DocBlock[];
  presence?: Collaborator[];
  showMenus?: boolean;
  showToolbar?: boolean;
  showRuler?: boolean;
  /** Page viewport height in px. Omit to size to content. */
  pageHeight?: number;
  className?: string;
}

const CHIP: Record<NonNullable<Collaborator["color"]>, string> = {
  blue: "bg-blue-500",
  emerald: "bg-emerald-500",
  amber: "bg-amber-500",
  rose: "bg-rose-500",
  purple: "bg-purple-500",
};

export default function GoogleDocs({
  title = "Untitled document",
  savedNote = "All changes saved in Drive",
  blocks,
  presence = [],
  showMenus = true,
  showToolbar = true,
  showRuler = true,
  pageHeight,
  className,
}: GoogleDocsProps) {
  return (
    <div
      className={cn(
        "border border-border rounded-lg overflow-hidden bg-card shadow-lg",
        className
      )}
    >
      <GoogleAppBar
        mark="≡"
        markColor="blue"
        title={title}
        savedNote={savedNote}
        menus={showMenus ? DOCS_MENUS : []}
        rightSlot={
          presence.length > 0 ? (
            <div className="flex -space-x-2">
              {presence.map((person, i) => (
                <span
                  key={i}
                  title={person.initials}
                  className={cn(
                    "w-7 h-7 rounded-full ring-2 ring-card flex items-center justify-center text-[11px] font-medium text-white",
                    CHIP[person.color ?? "blue"]
                  )}
                >
                  {person.initials}
                </span>
              ))}
            </div>
          ) : undefined
        }
        toolbar={
          showToolbar ? (
            <>
              <Search className="w-4 h-4 shrink-0" />
              <ToolbarDivider />
              <Undo2 className="w-4 h-4 shrink-0" />
              <Redo2 className="w-4 h-4 shrink-0" />
              <Printer className="w-4 h-4 shrink-0" />
              <Paintbrush className="w-4 h-4 shrink-0" />
              <ToolbarDivider />
              <span className="text-sm shrink-0">100%</span>
              <ChevronDown className="w-3 h-3 shrink-0" />
              <ToolbarDivider />
              <span className="text-sm shrink-0">Normal text</span>
              <ChevronDown className="w-3 h-3 shrink-0" />
              <ToolbarDivider />
              <Bold className="w-4 h-4 shrink-0" />
              <Italic className="w-4 h-4 shrink-0" />
              <Underline className="w-4 h-4 shrink-0" />
              <Link2 className="w-4 h-4 shrink-0" />
              <ToolbarDivider />
              <AlignLeft className="w-4 h-4 shrink-0" />
              <List className="w-4 h-4 shrink-0" />
              <ListOrdered className="w-4 h-4 shrink-0" />
            </>
          ) : undefined
        }
      />

      {/* Page area */}
      <div
        className="bg-muted/40 border-t border-border overflow-auto py-6 px-4"
        style={pageHeight ? { height: `${pageHeight}px` } : undefined}
      >
        <div className="mx-auto max-w-2xl bg-white dark:bg-zinc-900 shadow-sm rounded-sm">
          {showRuler && (
            <div className="h-6 border-b border-border/60 flex items-center px-10">
              <div className="flex-1 h-1 border-x-2 border-muted-foreground/40" />
            </div>
          )}

          <div className="px-10 py-8 text-zinc-900 dark:text-zinc-100">
            {blocks.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Block({ block }: { block: DocBlock }) {
  const tone = block.suggested
    ? "text-emerald-700 dark:text-emerald-400 underline decoration-emerald-500/40"
    : "";

  switch (block.type) {
    case "spacer":
      return <div className="h-4" />;
    case "title":
      return <h1 className={cn("text-3xl font-normal mb-4", tone)}>{block.text}</h1>;
    case "h1":
      return <h2 className={cn("text-2xl font-normal mt-5 mb-2", tone)}>{block.text}</h2>;
    case "h2":
      return (
        <h3 className={cn("text-lg font-medium mt-4 mb-1.5 text-blue-900 dark:text-blue-300", tone)}>
          {block.text}
        </h3>
      );
    case "bullet":
      return (
        <div className={cn("flex gap-2 text-[15px] leading-7 ml-4", tone)}>
          <span className="select-none">•</span>
          <span>{block.text}</span>
        </div>
      );
    case "numbered":
      return (
        <div className={cn("flex gap-2 text-[15px] leading-7 ml-4", tone)}>
          <span className="select-none">–</span>
          <span>{block.text}</span>
        </div>
      );
    default:
      return <p className={cn("text-[15px] leading-7 mb-2", tone)}>{block.text}</p>;
  }
}
