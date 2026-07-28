import { useState } from "react";
import {
  Search, Undo2, Redo2, Printer, Paintbrush, ChevronDown, Minus, Plus,
} from "lucide-react";
import { cn } from "@/lib/utils";
import GoogleAppBar, { SHEETS_MENUS, ToolbarDivider } from "../_shared/googleAppBar";

/**
 * Google Sheets: app bar, formula bar with a name box, column/row headers, and
 * a cell grid with a selected cell and its fill handle.
 *
 * Cells are addressed the way a spreadsheet actually is — `data` is a map of
 * `"A1"` → value — so fixtures read like a spreadsheet instead of a nested
 * array, and a sparse sheet stays sparse.
 */

export interface GoogleSheetsProps {
  title?: string;
  /** Column count (labelled A, B, C…) or explicit labels. */
  columns?: number | string[];
  rows?: number;
  /** Cell values by A1 reference, e.g. `{ A1: "Mango" }`. */
  data?: Record<string, string>;
  /** Uncontrolled initial selection. */
  defaultSelected?: string;
  /** Controlled selection, e.g. "A1". */
  selected?: string;
  onSelect?: (ref: string) => void;
  /** Render row 1 bold with a tinted background. */
  headerRow?: boolean;
  showMenus?: boolean;
  showToolbar?: boolean;
  showFormulaBar?: boolean;
  columnWidth?: number;
  rowHeight?: number;
  className?: string;
}

/** 0 → "A", 25 → "Z", 26 → "AA". */
export function columnLabel(index: number): string {
  let label = "";
  let n = index;
  while (n >= 0) {
    label = String.fromCharCode(65 + (n % 26)) + label;
    n = Math.floor(n / 26) - 1;
  }
  return label;
}

export default function GoogleSheets({
  title = "Untitled spreadsheet",
  columns = 6,
  rows = 7,
  data = {},
  defaultSelected = "A1",
  selected: controlledSelected,
  onSelect,
  headerRow = false,
  showMenus = true,
  showToolbar = true,
  showFormulaBar = true,
  columnWidth = 120,
  rowHeight = 30,
  className,
}: GoogleSheetsProps) {
  const [uncontrolled, setUncontrolled] = useState(defaultSelected);
  const selected = controlledSelected ?? uncontrolled;

  const labels =
    typeof columns === "number"
      ? Array.from({ length: columns }, (_, i) => columnLabel(i))
      : columns;

  const select = (ref: string) => {
    if (controlledSelected === undefined) setUncontrolled(ref);
    onSelect?.(ref);
  };

  const selectedCol = selected.replace(/\d+/g, "");
  const selectedRow = Number(selected.replace(/\D+/g, ""));

  return (
    <div
      className={cn(
        "border border-border rounded-lg overflow-hidden bg-card shadow-lg",
        className
      )}
    >
      <GoogleAppBar
        mark="▦"
        markColor="green"
        title={title}
        menus={showMenus ? [...SHEETS_MENUS, "Accessibility"] : []}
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
              <span className="text-sm shrink-0">$</span>
              <span className="text-sm shrink-0">%</span>
              <span className="text-sm shrink-0">.0</span>
              <span className="text-sm shrink-0">.00</span>
              <span className="text-sm shrink-0">123</span>
              <ToolbarDivider />
              <span className="text-sm shrink-0">Default</span>
              <ChevronDown className="w-3 h-3 shrink-0" />
              <ToolbarDivider />
              <Minus className="w-3.5 h-3.5 shrink-0" />
              <span className="text-sm px-1.5 border border-border rounded shrink-0">10</span>
              <Plus className="w-3.5 h-3.5 shrink-0" />
            </>
          ) : undefined
        }
      />

      {/* Formula bar */}
      {showFormulaBar && (
        <div className="flex items-center gap-2 px-3 py-1.5 border-y border-border bg-card text-sm">
          <div className="flex items-center gap-1 w-20 shrink-0">
            <span className="font-medium">{selected}</span>
            <ChevronDown className="w-3 h-3 text-muted-foreground ml-auto" />
          </div>
          <span className="w-px h-4 bg-border shrink-0" />
          <span className="text-muted-foreground italic shrink-0">fx</span>
          <span className="truncate">{data[selected] ?? ""}</span>
        </div>
      )}

      {/* Grid */}
      <div className="overflow-auto">
        <table className="border-collapse table-fixed">
          <thead>
            <tr>
              <th
                className="sticky left-0 z-10 bg-muted border border-border"
                style={{ width: 44, height: rowHeight }}
              />
              {labels.map((label) => (
                <th
                  key={label}
                  className={cn(
                    "border border-border text-xs font-normal text-muted-foreground",
                    label === selectedCol && "bg-blue-500/20 text-foreground"
                  )}
                  style={{ width: columnWidth, height: rowHeight }}
                >
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: rows }, (_, r) => {
              const rowNum = r + 1;
              return (
                <tr key={rowNum}>
                  <th
                    className={cn(
                      "sticky left-0 z-10 bg-muted border border-border text-xs font-normal text-muted-foreground",
                      rowNum === selectedRow && "bg-blue-500/20 text-foreground"
                    )}
                    style={{ width: 44, height: rowHeight }}
                  >
                    {rowNum}
                  </th>
                  {labels.map((label) => {
                    const ref = `${label}${rowNum}`;
                    const isSelected = ref === selected;
                    const isHeaderRow = headerRow && rowNum === 1;
                    return (
                      <td
                        key={ref}
                        onClick={() => select(ref)}
                        className={cn(
                          "relative border border-border px-2 text-sm cursor-cell truncate",
                          isHeaderRow && "font-medium bg-muted/50",
                          isSelected && "outline outline-2 -outline-offset-1 outline-blue-600"
                        )}
                        style={{ width: columnWidth, height: rowHeight }}
                      >
                        {data[ref] ?? ""}
                        {isSelected && (
                          <span className="absolute -bottom-[3px] -right-[3px] w-1.5 h-1.5 rounded-full bg-blue-600" />
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
