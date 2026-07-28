import type { ReactNode } from "react";
import { Lock, Globe, ArrowLeft, ArrowRight, RotateCw, Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Generic browser frame: traffic lights, tab strip, address bar. Wraps any
 * other chrome to say "this is a web app" without that chrome having to grow
 * its own window decoration.
 *
 * Force multiplier rather than a component: `google-docs`, `google-drive`, and
 * `gmail-inbox` all read as themselves inside this, so none of them ship
 * window chrome of their own.
 */

export interface BrowserTab {
  title: string;
  active?: boolean;
  /** Single emoji or letter shown as the favicon. */
  favicon?: string;
}

export interface BrowserWindowProps {
  /** Address-bar text. Strip the scheme — the lock icon conveys https. */
  url: string;
  tabs?: BrowserTab[];
  /** Lock (true) vs globe (false) in the address bar. */
  secure?: boolean;
  showNavButtons?: boolean;
  showTrafficLights?: boolean;
  /** New-tab `+` and per-tab `×`. Off by default — clutter on a slide. */
  showTabControls?: boolean;
  /** Fixed body height in px. Omit to size to content. */
  bodyHeight?: number;
  /** Body background. "app" = card, "page" = white sheet for document apps. */
  surface?: "app" | "page";
  children: ReactNode;
  className?: string;
}

export default function BrowserWindow({
  url,
  tabs = [],
  secure = true,
  showNavButtons = true,
  showTrafficLights = true,
  showTabControls = false,
  bodyHeight,
  surface = "app",
  children,
  className,
}: BrowserWindowProps) {
  return (
    <div
      className={cn(
        "border border-border rounded-lg overflow-hidden bg-card shadow-lg",
        className
      )}
    >
      {/* Tab strip */}
      {tabs.length > 0 && (
        <div className="bg-muted px-2 pt-2 flex items-end gap-1">
          {showTrafficLights && (
            <div className="flex gap-1.5 px-2 pb-2.5">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
          )}
          {tabs.map((tab, i) => (
            <div
              key={i}
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 rounded-t-lg text-xs max-w-[180px] min-w-0",
                tab.active
                  ? "bg-card text-foreground"
                  : "bg-muted-foreground/10 text-muted-foreground"
              )}
            >
              <span className="shrink-0">{tab.favicon ?? "○"}</span>
              <span className="truncate">{tab.title}</span>
              {showTabControls && <X className="w-3 h-3 shrink-0 opacity-50" />}
            </div>
          ))}
          {showTabControls && (
            <Plus className="w-4 h-4 text-muted-foreground mb-1.5 ml-1 shrink-0" />
          )}
        </div>
      )}

      {/* Address bar */}
      <div
        className={cn(
          "px-3 py-2 flex items-center gap-2 border-b border-border",
          tabs.length > 0 ? "bg-card" : "bg-muted"
        )}
      >
        {tabs.length === 0 && showTrafficLights && (
          <div className="flex gap-1.5 mr-1">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
        )}

        {showNavButtons && (
          <div className="flex items-center gap-1 text-muted-foreground/60 shrink-0">
            <ArrowLeft className="w-4 h-4" />
            <ArrowRight className="w-4 h-4" />
            <RotateCw className="w-3.5 h-3.5" />
          </div>
        )}

        <div className="flex-1 min-w-0 flex items-center gap-2 px-3 py-1 rounded-full bg-muted text-xs">
          {secure ? (
            <Lock className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
          ) : (
            <Globe className="w-3 h-3 text-muted-foreground shrink-0" />
          )}
          <span className="truncate text-muted-foreground">{url}</span>
        </div>
      </div>

      {/* Body */}
      <div
        className={cn("overflow-auto", surface === "page" ? "bg-muted/40" : "bg-card")}
        style={bodyHeight ? { height: `${bodyHeight}px` } : undefined}
      >
        {children}
      </div>
    </div>
  );
}
