import { useState, type ReactNode } from "react";
import { FileText, Code, Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import { accentClasses, type ChromeAccent } from "../_shared/accent";

/**
 * Obsidian-style note pane with a Source / Preview toggle.
 *
 * Harvested from workshops-hub `ai-assistant/.../scenes/WhatIfScene.tsx`.
 * In the original, Preview was ~60 lines of hand-written JSX while Source
 * rendered a separate markdown string — the two views could (and did) drift.
 * Here a single `content` string drives both.
 */

export type NoteView = "preview" | "source";

export interface ObsidianNoteProps {
  /** Shown in the title bar, e.g. "2026-02-15.md". */
  filename: string;
  /** Markdown. Drives BOTH the preview and the source tab. */
  content: string;
  /** Right-hand title-bar label. Set to null to hide. */
  appLabel?: string | null;
  /** false drops the border/rounding/shadow so it can sit inside another frame,
   *  e.g. as the content pane of `obsidian-workspace`. */
  frame?: boolean;
  /** Uncontrolled starting view. */
  defaultView?: NoteView;
  /** Controlled view. Pass with `onViewChange` to drive from a slide step. */
  view?: NoteView;
  onViewChange?: (view: NoteView) => void;
  /** Hide the Source/Preview button when the slide shouldn't be clickable. */
  showViewToggle?: boolean;
  /** Table rows containing any of these substrings get an accent wash. */
  highlightRows?: string[];
  accent?: ChromeAccent;
  /** Scroll cap for the note body. Number = px. */
  maxHeight?: number | string;
  className?: string;
}

export default function ObsidianNote({
  filename,
  content,
  appLabel = "Obsidian",
  frame = true,
  defaultView = "preview",
  view: controlledView,
  onViewChange,
  showViewToggle = true,
  highlightRows = [],
  accent = "orange",
  maxHeight = 400,
  className,
}: ObsidianNoteProps) {
  const [uncontrolledView, setUncontrolledView] = useState<NoteView>(defaultView);
  const view = controlledView ?? uncontrolledView;
  const a = accentClasses(accent);

  const setView = (next: NoteView) => {
    if (controlledView === undefined) setUncontrolledView(next);
    onViewChange?.(next);
  };

  return (
    <div
      className={cn(
        "bg-card",
        frame && "border border-border rounded-xl overflow-hidden shadow-lg",
        className
      )}
    >
      {/* Title bar */}
      <div className="bg-muted/50 px-4 py-2 border-b border-border flex items-center gap-2">
        <FileText className="w-4 h-4 text-muted-foreground shrink-0" />
        <span className="text-sm font-medium">{filename}</span>
        <div className="ml-auto flex items-center gap-2">
          {showViewToggle && (
            <button
              type="button"
              onClick={() => setView(view === "source" ? "preview" : "source")}
              className={cn(
                "flex items-center gap-1.5 px-2 py-1 rounded text-xs transition-colors",
                view === "source"
                  ? cn(a.wash, a.text)
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              {view === "source" ? (
                <>
                  <Eye className="w-3 h-3" /> Preview
                </>
              ) : (
                <>
                  <Code className="w-3 h-3" /> Source
                </>
              )}
            </button>
          )}
          {appLabel && (
            <span className="text-xs text-muted-foreground">{appLabel}</span>
          )}
        </div>
      </div>

      {/* Body */}
      <div
        className="p-6 font-mono text-sm overflow-y-auto"
        style={{
          maxHeight: typeof maxHeight === "number" ? `${maxHeight}px` : maxHeight,
        }}
      >
        {view === "source" ? (
          <pre className="text-xs text-muted-foreground whitespace-pre-wrap leading-relaxed">
            {content}
          </pre>
        ) : (
          <Markdown
            content={content}
            accentText={a.text}
            accentWash={a.wash}
            highlightRows={highlightRows}
          />
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * A deliberately small markdown subset: headings, GFM tables, bullets, tasks,
 * bold, inline code, and [[wikilinks]] (the Obsidian tell). Enough to make a
 * convincing note; not a general renderer. Swap in `marked` if you outgrow it.
 * ------------------------------------------------------------------------- */

interface MarkdownProps {
  content: string;
  accentText: string;
  accentWash: string;
  highlightRows: string[];
}

function Markdown({ content, accentText, accentWash, highlightRows }: MarkdownProps) {
  const lines = content.split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let key = 0;

  const isTableRow = (s: string) => s.trim().startsWith("|");
  const isTableDivider = (s: string) => /^\s*\|[\s:|-]+\|\s*$/.test(s);

  while (i < lines.length) {
    const line = lines[i];

    // Blank
    if (!line.trim()) {
      i++;
      continue;
    }

    // Heading
    const heading = /^(#{1,3})\s+(.*)$/.exec(line);
    if (heading) {
      const level = heading[1].length;
      const text = heading[2];
      const cls =
        level === 1
          ? "text-xl font-bold text-foreground mb-3"
          : level === 2
            ? "text-lg font-semibold text-foreground mt-6 mb-3"
            : "text-base font-medium text-foreground mt-4 mb-1";
      blocks.push(
        <div key={key++} className={cls}>
          <Inline text={text} accentText={accentText} />
        </div>
      );
      i++;
      continue;
    }

    // Table
    if (isTableRow(line) && i + 1 < lines.length && isTableDivider(lines[i + 1])) {
      const header = splitRow(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && isTableRow(lines[i])) {
        rows.push(splitRow(lines[i]));
        i++;
      }
      blocks.push(
        <table key={key++} className="w-full text-sm border-collapse my-3">
          <thead>
            <tr className="border-b border-border">
              {header.map((cell, ci) => (
                <th
                  key={ci}
                  className="text-left py-2 pr-4 text-muted-foreground font-medium"
                >
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, ri) => {
              const joined = row.join(" ");
              const hot = highlightRows.some((h) => joined.includes(h));
              return (
                <tr
                  key={ri}
                  className={cn(
                    "border-b border-border/50 last:border-0",
                    hot && accentWash
                  )}
                >
                  {row.map((cell, ci) => (
                    <td
                      key={ci}
                      className={cn(
                        "py-2 pr-4 last:pr-0",
                        hot ? accentText : ci === 0 ? "text-muted-foreground" : ""
                      )}
                    >
                      <Inline
                        text={cell}
                        accentText={hot ? accentText : accentText}
                      />
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      );
      continue;
    }

    // List (tasks + bullets), indent-nested
    const listItem = /^(\s*)-\s+(.*)$/.exec(line);
    if (listItem) {
      const items: ReactNode[] = [];
      while (i < lines.length) {
        const m = /^(\s*)-\s+(.*)$/.exec(lines[i]);
        if (!m) break;
        const depth = Math.floor(m[1].length / 2);
        const body = m[2];
        const task = /^\[( |x|X)\]\s+(.*)$/.exec(body);
        items.push(
          <div
            key={items.length}
            className={cn(
              "flex items-start gap-2 text-sm",
              depth === 0 ? "pl-4" : "pl-8",
              depth > 0 && "text-xs text-muted-foreground"
            )}
          >
            {task ? (
              <>
                <span
                  className={cn(
                    "w-4 h-4 mt-0.5 border border-muted-foreground rounded flex-shrink-0 flex items-center justify-center text-[10px]",
                    task[1].toLowerCase() === "x" && "text-foreground"
                  )}
                >
                  {task[1].toLowerCase() === "x" ? "✓" : ""}
                </span>
                <span className={cn(task[1].toLowerCase() === "x" && "line-through opacity-60")}>
                  <Inline text={task[2]} accentText={accentText} />
                </span>
              </>
            ) : (
              <>
                {depth > 0 && <span className="opacity-50 select-none">·</span>}
                <span>
                  <Inline text={body} accentText={accentText} />
                </span>
              </>
            )}
          </div>
        );
        i++;
      }
      blocks.push(
        <div key={key++} className="space-y-1 my-2">
          {items}
        </div>
      );
      continue;
    }

    // Paragraph
    blocks.push(
      <p key={key++} className="text-sm my-2">
        <Inline text={line} accentText={accentText} />
      </p>
    );
    i++;
  }

  return <div className="space-y-1">{blocks}</div>;
}

function splitRow(row: string): string[] {
  return row
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((c) => c.trim());
}

/** Inline spans: **bold**, `code`, and [[wikilinks]]. */
function Inline({ text, accentText }: { text: string; accentText: string }) {
  const parts: ReactNode[] = [];
  const pattern = /(\[\[[^\]]+\]\]|\*\*[^*]+\*\*|`[^`]+`)/g;
  let last = 0;
  let key = 0;
  let m: RegExpExecArray | null;

  while ((m = pattern.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const token = m[0];

    if (token.startsWith("[[")) {
      parts.push(
        <span key={key++} className={cn(accentText, "cursor-pointer hover:underline")}>
          {token.slice(2, -2)}
        </span>
      );
    } else if (token.startsWith("**")) {
      // Recurse: bold frequently wraps a wikilink (`**[[A. Rivera]]**`), and the
      // bold alternative wins the match, so the inner token needs another pass.
      // Terminates because the inner string is strictly shorter.
      parts.push(
        <strong key={key++} className="font-semibold text-foreground">
          <Inline text={token.slice(2, -2)} accentText={accentText} />
        </strong>
      );
    } else {
      parts.push(
        <code key={key++} className="px-1 py-0.5 rounded bg-muted text-xs">
          {token.slice(1, -1)}
        </code>
      );
    }
    last = m.index + token.length;
  }
  if (last < text.length) parts.push(text.slice(last));

  return <>{parts}</>;
}
