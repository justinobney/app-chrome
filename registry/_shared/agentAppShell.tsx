import type { ComponentType, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * The desktop-app skeleton shared by `claude-desktop` and `codex-app`: window
 * controls, a left sidebar (nav → sections → user footer), a main column with
 * an optional title bar and composer, and an optional right panel.
 *
 * Those two apps look different but are laid out identically. Factoring this
 * out is the same call as `_shared/googleAppBar.tsx` — the alternative is two
 * copies that drift, which is how the four TerminalMockups happened.
 *
 * Everything visual is a slot. This module owns layout, not identity.
 */

export interface ShellNavItem {
  label: string;
  Icon?: ComponentType<{ className?: string }>;
  /** Small pill after the label, e.g. "Beta". */
  badge?: string;
  active?: boolean;
}

export interface ShellSectionItem {
  label: string;
  Icon?: ComponentType<{ className?: string }>;
  active?: boolean;
  /** Dimmed — "Show more", "No chats". */
  muted?: boolean;
  /** Indent level; each step is 14px. */
  depth?: number;
}

export interface ShellSection {
  /** Small dimmed heading, e.g. "Pinned" / "Recents". */
  label?: string;
  items: ShellSectionItem[];
  /** Right-hand affordance on the section heading. */
  action?: ReactNode;
}

export interface AgentAppShellProps {
  showWindowControls?: boolean;
  /** Rendered above the nav — segmented tabs, app switcher, search row. */
  sidebarHeader?: ReactNode;
  nav?: ShellNavItem[];
  sections?: ShellSection[];
  /** Pinned to the bottom of the sidebar — user chip, labs entry. */
  sidebarFooter?: ReactNode;
  sidebarWidth?: number;
  /** Top bar of the main column. */
  titleBar?: ReactNode;
  /** Right-hand panel, e.g. the Cowork progress rail. */
  rightPanel?: ReactNode;
  rightPanelWidth?: number;
  /** Main scrolling content. */
  children: ReactNode;
  /** Pinned below the content. */
  composer?: ReactNode;
  /** Small centred disclaimer under the composer. */
  footnote?: string;
  height?: number;
  className?: string;
}

export default function AgentAppShell({
  showWindowControls = true,
  sidebarHeader,
  nav = [],
  sections = [],
  sidebarFooter,
  sidebarWidth = 240,
  titleBar,
  rightPanel,
  rightPanelWidth = 300,
  children,
  composer,
  footnote,
  height = 620,
  className,
}: AgentAppShellProps) {
  return (
    <div
      className={cn(
        "flex rounded-xl overflow-hidden border border-border bg-card shadow-xl text-sm",
        className
      )}
      style={{ height: `${height}px` }}
    >
      {/* Sidebar */}
      <aside
        className="shrink-0 flex flex-col bg-muted/40 border-r border-border"
        style={{ width: `${sidebarWidth}px` }}
      >
        {showWindowControls && (
          <div className="flex items-center gap-1.5 px-4 pt-3.5 pb-1 shrink-0">
            <span className="w-3 h-3 rounded-full bg-red-500/90" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/90" />
            <span className="w-3 h-3 rounded-full bg-green-500/90" />
          </div>
        )}

        {sidebarHeader && <div className="px-3 pt-2 shrink-0">{sidebarHeader}</div>}

        <div className="flex-1 overflow-y-auto px-2 py-2 min-h-0">
          {nav.length > 0 && (
            <div className="space-y-0.5 mb-4">
              {nav.map((item) => (
                <div
                  key={item.label}
                  className={cn(
                    "flex items-center gap-2.5 px-2 py-1.5 rounded-lg",
                    item.active ? "bg-muted" : "hover:bg-muted/60"
                  )}
                >
                  {item.Icon && (
                    <item.Icon className="w-4 h-4 shrink-0 text-muted-foreground" />
                  )}
                  <span className="truncate">{item.label}</span>
                  {item.badge && (
                    <span className="ml-1 px-1.5 py-0.5 rounded text-[10px] bg-muted-foreground/15 text-muted-foreground shrink-0">
                      {item.badge}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}

          {sections.map((section, si) => (
            <div key={si} className="mb-4">
              {section.label && (
                <div className="flex items-center px-2 mb-1">
                  <span className="text-xs text-muted-foreground">{section.label}</span>
                  {section.action && <span className="ml-auto">{section.action}</span>}
                </div>
              )}
              <div className="space-y-0.5">
                {section.items.map((item, ii) => (
                  <div
                    key={ii}
                    className={cn(
                      "flex items-center gap-2.5 px-2 py-1 rounded-lg text-[13px]",
                      item.active && "bg-muted",
                      item.muted ? "text-muted-foreground/60" : "text-foreground/90",
                      !item.active && "hover:bg-muted/60"
                    )}
                    style={{ paddingLeft: `${(item.depth ?? 0) * 14 + 8}px` }}
                  >
                    {item.Icon && (
                      <item.Icon className="w-3.5 h-3.5 shrink-0 text-muted-foreground" />
                    )}
                    <span className="truncate">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {sidebarFooter && (
          <div className="shrink-0 border-t border-border">{sidebarFooter}</div>
        )}
      </aside>

      {/* Main column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {titleBar && (
          <div className="shrink-0 px-5 py-3 flex items-center gap-2">{titleBar}</div>
        )}

        <div className="flex-1 min-h-0 flex">
          <div className="flex-1 min-w-0 flex flex-col">
            <div className="flex-1 overflow-y-auto px-6">{children}</div>

            {composer && <div className="shrink-0 px-6 pb-2 pt-1">{composer}</div>}
            {footnote && (
              <div className="shrink-0 pb-3 text-center text-[11px] text-muted-foreground">
                {footnote}
              </div>
            )}
          </div>

          {rightPanel && (
            <div
              className="shrink-0 border-l border-border overflow-y-auto"
              style={{ width: `${rightPanelWidth}px` }}
            >
              {rightPanel}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/** Segmented control used in both apps' sidebar headers. */
export function SegmentedTabs({
  tabs,
  active,
  onChange,
}: {
  tabs: { label: string; Icon?: ComponentType<{ className?: string }> }[];
  active: string;
  onChange?: (label: string) => void;
}) {
  return (
    <div className="flex p-0.5 rounded-lg bg-muted/70">
      {tabs.map((tab) => (
        <button
          key={tab.label}
          type="button"
          onClick={() => onChange?.(tab.label)}
          className={cn(
            "flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-[13px] transition-colors",
            tab.label === active
              ? "bg-card shadow-sm text-foreground"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {tab.Icon && <tab.Icon className="w-3.5 h-3.5" />}
          {tab.label}
        </button>
      ))}
    </div>
  );
}
