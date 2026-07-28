import {
  Home, Code2, Plus, FolderClosed, Sparkles, Clock, Package, Palette,
  MessageCircle, ListTree, ChevronDown, Mic, AudioLines, PanelLeft, Search,
  FileText, ChevronRight, X, SlidersHorizontal, Download, Folder,
} from "lucide-react";
import { cn } from "@/lib/utils";
import AgentAppShell, { SegmentedTabs, type ShellSection } from "../_shared/agentAppShell";

/**
 * The Claude desktop app: sidebar, conversation, composer — plus the Cowork
 * right panel (Progress / Outputs / Context) when `cowork` is passed.
 *
 * Chat and Cowork are the *same* window with one extra panel, so this is one
 * component with a mode rather than two. Pass `cowork` to get the panel; the
 * composer's Chat/Cowork toggle follows `mode`.
 */

export interface AssistantBlock {
  /** Dimmed one-line summary above a response — Claude's "thinking" caption. */
  kind: "thinking" | "text" | "tool" | "artifact";
  text?: string;
  /** `artifact` only. */
  title?: string;
  meta?: string;
  action?: string;
}

export type ChatTurn =
  | { role: "user"; text: string; image?: boolean }
  | { role: "assistant"; blocks: AssistantBlock[] };

export interface CoworkOutput {
  name: string;
  kind?: "md" | "csv" | "json" | "txt";
  inFolder?: boolean;
}

export interface CoworkPanel {
  /** Header right-hand label, e.g. "4 of 4". */
  progress?: string;
  outputs?: CoworkOutput[];
  /** Folder/file names under Context. */
  context?: string[];
}

export interface ClaudeDesktopProps {
  /** Title-bar conversation name. Omit for the new-chat empty state. */
  conversationTitle?: string;
  turns?: ChatTurn[];
  /** Empty-state greeting, e.g. "Hey, early bird". */
  greeting?: string;
  placeholder?: string;
  mode?: "chat" | "cowork";
  /** Show the Chat/Cowork segmented toggle in the composer. */
  showModeToggle?: boolean;
  model?: string;
  effort?: string;
  cowork?: CoworkPanel;
  /** Banner above the composer, e.g. the auto-approve notice. */
  notice?: string;
  pinned?: string[];
  recents?: string[];
  user?: { name: string; plan?: string; initials?: string };
  footnote?: string;
  height?: number;
  className?: string;
}

const NAV = [
  { label: "New", Icon: Plus },
  { label: "Projects", Icon: FolderClosed },
  { label: "Artifacts", Icon: Sparkles },
  { label: "Scheduled", Icon: Clock },
  { label: "Dispatch", Icon: Package, badge: "Beta" },
  { label: "Customize", Icon: Palette },
];

const OUTPUT_TINT: Record<NonNullable<CoworkOutput["kind"]>, string> = {
  md: "text-blue-500",
  csv: "text-emerald-600",
  json: "text-amber-500",
  txt: "text-muted-foreground",
};

export default function ClaudeDesktop({
  conversationTitle,
  turns = [],
  greeting = "Hey, early bird",
  placeholder = "Write a message…",
  mode = "chat",
  showModeToggle = false,
  model = "Opus 4.8",
  effort = "High",
  cowork,
  notice,
  pinned = [],
  recents = [],
  user = { name: "You", plan: "Max", initials: "Y" },
  footnote = "Claude is AI and can make mistakes. Please double-check responses.",
  height = 640,
  className,
}: ClaudeDesktopProps) {
  const sections: ShellSection[] = [];

  if (pinned.length > 0) {
    sections.push({
      label: "Pinned",
      items: pinned.map((label) => ({ label, Icon: ListTree })),
    });
  }
  if (recents.length > 0) {
    sections.push({
      label: "Recents",
      action: <SlidersHorizontal className="w-3.5 h-3.5 text-muted-foreground" />,
      items: recents.map((label, i) => ({
        label,
        Icon: MessageCircle,
        active: i === 0 && !conversationTitle ? false : label === conversationTitle,
      })),
    });
  }

  return (
    <AgentAppShell
      height={height}
      className={className}
      sidebarHeader={
        <>
          <div className="flex items-center gap-3 px-1 pb-2 text-muted-foreground">
            <PanelLeft className="w-4 h-4" />
            <Search className="w-4 h-4" />
          </div>
          <SegmentedTabs
            tabs={[
              { label: "Home", Icon: Home },
              { label: "Code", Icon: Code2 },
            ]}
            active="Home"
          />
        </>
      }
      nav={NAV.map((n) => ({ ...n, active: !conversationTitle && n.label === "New" }))}
      sections={sections}
      sidebarFooter={
        <>
          <div className="flex items-center gap-2.5 px-4 py-2.5 text-[13px] border-b border-border">
            <Palette className="w-4 h-4 text-muted-foreground" />
            Design
            <span className="px-1.5 py-0.5 rounded text-[10px] bg-muted-foreground/15 text-muted-foreground">
              Labs
            </span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2.5">
            <span className="w-6 h-6 rounded-full bg-muted-foreground/20 flex items-center justify-center text-[10px] font-medium">
              {user.initials ?? user.name.slice(0, 2).toUpperCase()}
            </span>
            <span className="text-[13px]">{user.name}</span>
            {user.plan && (
              <span className="text-[13px] text-muted-foreground">· {user.plan}</span>
            )}
            <ChevronDown className="w-3.5 h-3.5 text-muted-foreground ml-1" />
            <Download className="w-3.5 h-3.5 text-muted-foreground ml-auto" />
          </div>
        </>
      }
      titleBar={
        conversationTitle ? (
          <>
            <span className="font-medium">{conversationTitle}</span>
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          </>
        ) : undefined
      }
      rightPanel={cowork ? <CoworkRail {...cowork} /> : undefined}
      composer={
        <>
          {notice && (
            <div className="mb-2 px-4 py-2.5 rounded-lg bg-muted/60 border border-border text-[13px] text-muted-foreground flex items-start gap-2">
              <span className="flex-1">{notice}</span>
              <X className="w-3.5 h-3.5 shrink-0 mt-0.5" />
            </div>
          )}
          <div className="rounded-2xl border border-border bg-card px-4 py-3 shadow-sm">
            <div className="text-muted-foreground mb-3">{placeholder}</div>
            <div className="flex items-center gap-2">
              <Plus className="w-4 h-4 text-muted-foreground" />
              {showModeToggle && (
                <div className="flex p-0.5 rounded-lg bg-muted/70 text-[13px]">
                  <span
                    className={cn(
                      "px-3 py-0.5 rounded-md",
                      mode === "chat" ? "bg-card shadow-sm" : "text-muted-foreground"
                    )}
                  >
                    Chat
                  </span>
                  <span
                    className={cn(
                      "px-3 py-0.5 rounded-md",
                      mode === "cowork" ? "bg-card shadow-sm" : "text-muted-foreground"
                    )}
                  >
                    Cowork
                  </span>
                </div>
              )}
              <div className="ml-auto flex items-center gap-2 text-[13px]">
                <span className="font-medium">{model}</span>
                <span className="text-muted-foreground">{effort}</span>
                <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
                <Mic className="w-4 h-4 text-muted-foreground ml-1" />
                <AudioLines className="w-4 h-4 text-muted-foreground" />
              </div>
            </div>
          </div>
        </>
      }
      footnote={footnote}
    >
      {turns.length === 0 ? (
        <div className="h-full flex flex-col items-center justify-center -mt-16">
          <div className="flex items-center gap-3">
            <span className="text-3xl text-orange-500 leading-none">✳</span>
            <span className="text-3xl font-serif">{greeting}</span>
          </div>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto py-4 space-y-6">
          {turns.map((turn, i) =>
            turn.role === "user" ? (
              <div key={i} className="flex flex-col items-end gap-2">
                {turn.image && (
                  <div className="w-28 h-24 rounded-lg bg-zinc-800 border border-border" />
                )}
                <div className="max-w-[80%] rounded-2xl bg-muted px-4 py-2.5">
                  {turn.text}
                </div>
              </div>
            ) : (
              <div key={i} className="space-y-3">
                {turn.blocks.map((block, bi) => (
                  <AssistantBlockView key={bi} block={block} />
                ))}
              </div>
            )
          )}
        </div>
      )}
    </AgentAppShell>
  );
}

function AssistantBlockView({ block }: { block: AssistantBlock }) {
  switch (block.kind) {
    case "thinking":
    case "tool":
      return <p className="text-[15px] text-muted-foreground">{block.text}</p>;
    case "artifact":
      return (
        <div className="flex items-center gap-3 rounded-xl border border-border px-3 py-3">
          <span className="w-11 h-11 rounded-lg bg-muted flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5 text-muted-foreground" />
          </span>
          <span className="min-w-0">
            <span className="block truncate">{block.title}</span>
            {block.meta && (
              <span className="block text-xs text-muted-foreground">{block.meta}</span>
            )}
          </span>
          {block.action && (
            <span className="ml-auto shrink-0 px-3 py-1.5 rounded-lg border border-border text-[13px]">
              {block.action}
            </span>
          )}
        </div>
      );
    default:
      return (
        <p className="text-[17px] leading-relaxed font-serif">{block.text}</p>
      );
  }
}

function CoworkRail({ progress, outputs = [], context = [] }: CoworkPanel) {
  return (
    <div className="p-3 text-[13px]">
      <div className="flex items-center gap-1.5 mb-3">
        <span className="font-medium">Progress</span>
        <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
        {progress && (
          <span className="ml-auto text-muted-foreground">{progress}</span>
        )}
      </div>

      <div className="flex items-center gap-1.5 mb-2">
        <span className="font-medium">Outputs</span>
        <span className="text-muted-foreground">{outputs.length}</span>
        <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
      </div>
      <div className="space-y-1 mb-4">
        {outputs.map((output, i) => (
          <div key={i} className="flex items-center gap-2 px-1 py-1 rounded hover:bg-muted/60">
            <FileText
              className={cn("w-4 h-4 shrink-0", OUTPUT_TINT[output.kind ?? "txt"])}
            />
            <span className="truncate">{output.name}</span>
            {output.inFolder && (
              <Folder className="w-3.5 h-3.5 text-muted-foreground ml-auto shrink-0" />
            )}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-1.5 mb-2">
        <span className="font-medium">Context</span>
        <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
      </div>
      <div className="space-y-1 border-t-2 border-blue-500 pt-2">
        {context.map((name, i) => (
          <div key={i} className="flex items-center gap-2 px-1 py-1">
            <Folder className="w-4 h-4 text-muted-foreground shrink-0" />
            <span className="truncate">{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
