import {
  Plus, Feather, Code2, ChevronDown, ArrowUp, Search, Star, List, LayoutGrid,
  Smartphone, Presentation, FileText, PenTool, PlayCircle, Link2, MoreHorizontal,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Claude Design home: the "What should we create?" prompt with its design-system
 * / template / model selectors, a template gallery, and a project table.
 *
 * The three selector pills under the prompt are the identity of this screen —
 * a generic prompt box with a send button could be any product. Keep them.
 */

export type TemplateKind =
  | "mobile" | "slides" | "document" | "wireframe" | "animation" | "ui";

export interface DesignTemplate {
  label: string;
  kind?: TemplateKind;
}

export interface DesignProject {
  name: string;
  lastViewed: string;
  owner?: string;
  /** Tint of the thumbnail block. */
  thumbnail?: "dark" | "light" | "accent";
  shared?: boolean;
}

export interface ClaudeDesignProps {
  appName?: string;
  badge?: string;
  heading?: string;
  /** Text sitting in the prompt box. */
  promptText?: string;
  designSystem?: string;
  template?: string;
  model?: string;
  templates?: DesignTemplate[];
  tabs?: string[];
  activeTab?: string;
  projects?: DesignProject[];
  showTemplates?: boolean;
  showProjects?: boolean;
  userInitial?: string;
  className?: string;
}

const TEMPLATE_ICON: Record<TemplateKind, typeof Smartphone> = {
  mobile: Smartphone,
  slides: Presentation,
  document: FileText,
  wireframe: PenTool,
  animation: PlayCircle,
  ui: LayoutGrid,
};

const DEFAULT_TEMPLATES: DesignTemplate[] = [
  { label: "Mobile app design", kind: "mobile" },
  { label: "Slides", kind: "slides" },
  { label: "Document", kind: "document" },
  { label: "Wireframe", kind: "wireframe" },
  { label: "Animation", kind: "animation" },
  { label: "UI mockup", kind: "ui" },
];

const THUMB: Record<NonNullable<DesignProject["thumbnail"]>, string> = {
  dark: "bg-slate-800",
  light: "bg-muted",
  accent: "bg-teal-900",
};

export default function ClaudeDesign({
  appName = "Claude Design",
  badge = "Beta",
  heading = "What should we create?",
  promptText = "Turn my notes into a presentation",
  designSystem = "None",
  template = "None",
  model = "Opus 4.8",
  templates = DEFAULT_TEMPLATES,
  tabs = ["Projects", "Design systems", "Templates"],
  activeTab = "Projects",
  projects = [],
  showTemplates = true,
  showProjects = true,
  userInitial = "J",
  className,
}: ClaudeDesignProps) {
  return (
    <div
      className={cn(
        "rounded-xl overflow-hidden border border-border bg-background shadow-lg",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between px-6 py-4 border-b border-border">
        <div>
          <div className="text-2xl font-serif leading-none">{appName}</div>
          {badge && (
            <div className="text-[11px] text-muted-foreground mt-1">{badge}</div>
          )}
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm">What's new</span>
          <span className="w-7 h-7 rounded-full bg-muted flex items-center justify-center text-xs">
            {userInitial}
          </span>
        </div>
      </div>

      <div className="px-6 py-8">
        <h1 className="text-4xl font-serif text-center mb-8">{heading}</h1>

        {/* Prompt */}
        <div className="max-w-2xl mx-auto rounded-2xl border border-border bg-card shadow-sm px-5 py-4 mb-10">
          <div className="text-muted-foreground mb-5">{promptText}</div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="w-9 h-9 rounded-lg border border-border flex items-center justify-center shrink-0">
              <Plus className="w-4 h-4" />
            </span>

            <span className="flex items-stretch rounded-lg border border-border overflow-hidden shrink-0">
              <span className="px-2.5 flex items-center bg-purple-200/60 dark:bg-purple-500/20">
                <Feather className="w-4 h-4 text-purple-700 dark:text-purple-300" />
              </span>
              <span className="px-3 py-1 leading-tight">
                <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                  Design system <ChevronDown className="w-3 h-3" />
                </span>
                <span className="block text-[13px] truncate max-w-[160px]">
                  {designSystem}
                </span>
              </span>
            </span>

            <span className="rounded-lg border border-border px-3 py-1 leading-tight shrink-0">
              <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                Template <ChevronDown className="w-3 h-3" />
              </span>
              <span className="block text-[13px]">{template}</span>
            </span>

            <span className="w-9 h-9 rounded-lg border border-border flex items-center justify-center shrink-0">
              <Code2 className="w-4 h-4" />
            </span>

            <span className="ml-auto flex items-center gap-2 shrink-0">
              <span className="rounded-lg border border-border px-3 py-1 leading-tight">
                <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                  Model <ChevronDown className="w-3 h-3" />
                </span>
                <span className="block text-[13px]">{model}</span>
              </span>
              <span className="w-9 h-9 rounded-lg bg-orange-300/70 dark:bg-orange-500/40 flex items-center justify-center">
                <ArrowUp className="w-4 h-4" />
              </span>
            </span>
          </div>
        </div>

        {/* Template gallery */}
        {showTemplates && (
          <div className="mb-10">
            <div className="text-sm mb-3">Use a template</div>
            <div className="flex gap-3 overflow-x-auto pb-1">
              {templates.map((tpl, i) => {
                const Icon = TEMPLATE_ICON[tpl.kind ?? "document"];
                return (
                  <div
                    key={i}
                    className="w-40 shrink-0 rounded-xl border border-border overflow-hidden bg-card"
                  >
                    <div className="h-24 bg-muted/70 flex items-center justify-center">
                      <Icon className="w-8 h-8 text-muted-foreground/70" />
                    </div>
                    <div className="px-3 py-2.5 text-[13px] text-center truncate">
                      {tpl.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Projects */}
        {showProjects && (
          <div>
            <div className="flex items-center gap-2 mb-4">
              {tabs.map((tab) => (
                <span
                  key={tab}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-sm",
                    tab === activeTab ? "bg-muted font-medium" : "text-muted-foreground"
                  )}
                >
                  {tab}
                </span>
              ))}
              <div className="ml-auto flex items-center gap-2">
                <span className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border text-sm text-muted-foreground w-56">
                  <Search className="w-3.5 h-3.5" />
                  Search
                </span>
                <Star className="w-4 h-4 text-muted-foreground" />
                <span className="flex rounded-lg border border-border overflow-hidden">
                  <span className="p-1.5 bg-muted">
                    <List className="w-3.5 h-3.5" />
                  </span>
                  <span className="p-1.5 text-muted-foreground">
                    <LayoutGrid className="w-3.5 h-3.5" />
                  </span>
                </span>
              </div>
            </div>

            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-muted-foreground text-left">
                  <th className="font-normal py-2 pl-[76px]">Name</th>
                  <th className="font-normal py-2 w-40">
                    <span className="flex items-center gap-1">
                      Last viewed <ChevronDown className="w-3 h-3" />
                    </span>
                  </th>
                  <th className="font-normal py-2 w-36">All owners</th>
                  <th className="font-normal py-2 w-28">Access</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project, i) => (
                  <tr key={i} className="border-b border-border/60">
                    <td className="py-2.5">
                      <span className="flex items-center gap-4">
                        <span
                          className={cn(
                            "w-14 h-9 rounded shrink-0",
                            THUMB[project.thumbnail ?? "light"]
                          )}
                        />
                        <span className="truncate">{project.name}</span>
                      </span>
                    </td>
                    <td className="py-2.5 text-muted-foreground">{project.lastViewed}</td>
                    <td className="py-2.5">
                      <span className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-muted flex items-center justify-center text-[10px]">
                          {(project.owner ?? "You").slice(0, 1)}
                        </span>
                        {project.owner ?? "You"}
                      </span>
                    </td>
                    <td className="py-2.5">
                      <span className="flex items-center gap-3 text-muted-foreground">
                        <Link2 className="w-3.5 h-3.5" />
                        <MoreHorizontal className="w-3.5 h-3.5" />
                        <Star className="w-3.5 h-3.5" />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
