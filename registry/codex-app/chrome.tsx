import type { ComponentType, ReactNode } from "react";
import {
  SquarePen, GitPullRequest, LayoutGrid, Clock, AtSign, Search, ChevronDown,
  ArrowLeft, ArrowRight, Folder, Plus, Mic, ArrowUp, AlertTriangle, Zap,
  Telescope, Hammer, FileCheck2, Bug,
} from "lucide-react";
import { cn } from "@/lib/utils";
import AgentAppShell, { type ShellSection } from "../_shared/agentAppShell";

/**
 * The Codex desktop app (OpenAI's coding agent): project-tree sidebar, a
 * "What should we work on?" empty state with suggestion cards, and a composer
 * carrying the working directory and its access level.
 *
 * Built on `_shared/agentAppShell.tsx`, the same skeleton as `claude-desktop` —
 * these two are structurally the same window with different identity.
 *
 * The composer's working-directory chip and access warning are the details that
 * make it read as Codex rather than as a generic chat app; keep them.
 */

export interface CodexProject {
  name: string;
  chats?: string[];
  /** Renders a dimmed "Show more" under the chats. */
  showMore?: boolean;
  /** Dimmed placeholder when the project has no chats. */
  emptyNote?: string;
  active?: boolean;
}

export interface CodexSuggestion {
  label: string;
  Icon?: ComponentType<{ className?: string }>;
  tint?: "blue" | "purple" | "emerald" | "orange";
}

export interface CodexAppProps {
  /** Sidebar app-switcher label. */
  appName?: string;
  heading?: string;
  suggestions?: CodexSuggestion[];
  pinned?: string[];
  projects?: CodexProject[];
  /** Composer path chip, e.g. "~/Dev/Internal/Core". */
  workingDir?: string;
  placeholder?: string;
  /** Access pill next to the warning triangle. */
  accessLabel?: string;
  model?: string;
  effort?: string;
  user?: { name: string; initials?: string };
  /** Replaces the empty state with your own content. */
  children?: ReactNode;
  height?: number;
  className?: string;
}

const NAV = [
  { label: "New chat", Icon: SquarePen },
  { label: "Pull requests", Icon: GitPullRequest },
  { label: "Sites", Icon: LayoutGrid },
  { label: "Scheduled", Icon: Clock },
  { label: "Plugins", Icon: AtSign },
];

const DEFAULT_SUGGESTIONS: CodexSuggestion[] = [
  { label: "Explore and understand code", Icon: Telescope, tint: "blue" },
  { label: "Build a new feature, app, or tool", Icon: Hammer, tint: "purple" },
  { label: "Review code and suggest changes", Icon: FileCheck2, tint: "emerald" },
  { label: "Fix issues and failures", Icon: Bug, tint: "orange" },
];

const TINT: Record<NonNullable<CodexSuggestion["tint"]>, string> = {
  blue: "text-blue-500",
  purple: "text-purple-500",
  emerald: "text-emerald-500",
  orange: "text-orange-500",
};

export default function CodexApp({
  appName = "Codex",
  heading = "What should we work on?",
  suggestions = DEFAULT_SUGGESTIONS,
  pinned = [],
  projects = [],
  workingDir,
  placeholder = "Do anything",
  accessLabel = "Full access",
  model = "5.6 Sol",
  effort = "High",
  user = { name: "You", initials: "Y" },
  children,
  height = 640,
  className,
}: CodexAppProps) {
  const sections: ShellSection[] = [];

  if (pinned.length > 0) {
    sections.push({ label: "Pinned", items: pinned.map((label) => ({ label })) });
  }

  if (projects.length > 0) {
    sections.push({
      label: "Projects",
      items: projects.flatMap((project) => [
        { label: project.name, Icon: Folder, active: project.active },
        ...(project.chats ?? []).map((chat) => ({ label: chat, depth: 1 })),
        ...(project.emptyNote
          ? [{ label: project.emptyNote, depth: 1, muted: true }]
          : []),
        ...(project.showMore ? [{ label: "Show more", depth: 1, muted: true }] : []),
      ]),
    });
  }

  return (
    <AgentAppShell
      height={height}
      className={className}
      sidebarWidth={250}
      sidebarHeader={
        <>
          <div className="flex items-center gap-3 px-1 pb-2 text-muted-foreground">
            <ArrowLeft className="w-4 h-4" />
            <ArrowRight className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-1.5 px-1 pb-1">
            <span className="font-medium">{appName}</span>
            <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
            <Search className="w-4 h-4 text-muted-foreground ml-auto" />
          </div>
        </>
      }
      nav={NAV}
      sections={sections}
      sidebarFooter={
        <div className="flex items-center gap-2 px-4 py-2.5">
          <span className="w-6 h-6 rounded-full bg-amber-400/80 flex items-center justify-center text-[10px] font-medium text-amber-950">
            {user.initials ?? user.name.slice(0, 2).toUpperCase()}
          </span>
          <span className="text-[13px]">{user.name}</span>
          <span className="ml-auto w-4 h-4 rounded-full bg-blue-500" />
        </div>
      }
      composer={
        <div className="max-w-2xl mx-auto">
          {workingDir && (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-t-xl bg-muted/70 border border-b-0 border-border text-[13px] text-muted-foreground">
              <Folder className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{workingDir}</span>
            </div>
          )}
          <div
            className={cn(
              "border border-border bg-card px-4 py-3 shadow-sm",
              workingDir ? "rounded-b-xl" : "rounded-xl"
            )}
          >
            <div className="text-muted-foreground mb-3">{placeholder}</div>
            <div className="flex items-center gap-2">
              <Plus className="w-4 h-4 text-muted-foreground" />
              {accessLabel && (
                <span className="flex items-center gap-1.5 text-[13px] text-orange-600 dark:text-orange-400">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  {accessLabel}
                </span>
              )}
              <div className="ml-auto flex items-center gap-2 text-[13px]">
                <Zap className="w-3.5 h-3.5 text-orange-500" />
                <span className="font-medium">{model}</span>
                <span className="text-muted-foreground">{effort}</span>
                <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
                <Mic className="w-4 h-4 text-muted-foreground ml-1" />
                <span className="w-7 h-7 rounded-full bg-muted-foreground/20 flex items-center justify-center">
                  <ArrowUp className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>
        </div>
      }
    >
      {children ?? (
        <div className="h-full flex flex-col items-center justify-center -mt-8">
          <div className="w-14 h-14 rounded-2xl border-2 border-muted-foreground/30 flex items-center justify-center mb-6 text-muted-foreground/60 font-mono text-lg">
            {">_"}
          </div>
          <h2 className="text-2xl mb-8">{heading}</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 max-w-3xl w-full">
            {suggestions.map((suggestion, i) => (
              <div
                key={i}
                className="rounded-xl border border-border p-3 h-24 flex flex-col hover:bg-muted/40 transition-colors"
              >
                {suggestion.Icon && (
                  <suggestion.Icon
                    className={cn("w-4 h-4 mb-auto", TINT[suggestion.tint ?? "blue"])}
                  />
                )}
                <span className="text-[13px] leading-snug">{suggestion.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </AgentAppShell>
  );
}
