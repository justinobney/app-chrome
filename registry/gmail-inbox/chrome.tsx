import { Search, Star, Paperclip, RefreshCw, MoreVertical, Inbox } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Gmail thread list.
 *
 * Distinct from `notification-inbox`, which is a notification *centre* — short
 * typed alerts with icons. This is the mail client: sender / subject / snippet
 * on one line, unread rows in bold, category tabs.
 */

export interface MailThread {
  id?: string;
  sender: string;
  subject: string;
  /** Preview text after the subject, dimmed. */
  snippet?: string;
  /** Free-form, e.g. "8:22 AM" or "Feb 12". */
  date: string;
  unread?: boolean;
  starred?: boolean;
  hasAttachment?: boolean;
  /** Small pills before the subject, e.g. "Inbox". */
  labels?: string[];
  /** Reply count shown after the sender, e.g. 3. */
  count?: number;
}

export interface GmailInboxProps {
  threads: MailThread[];
  /** Category tabs. Pass `[]` to hide. */
  tabs?: string[];
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  searchPlaceholder?: string;
  showToolbar?: boolean;
  selectedId?: string | null;
  onSelect?: (thread: MailThread) => void;
  maxHeight?: number;
  className?: string;
}

export default function GmailInbox({
  threads,
  tabs = ["Primary", "Promotions", "Social"],
  activeTab,
  onTabChange,
  searchPlaceholder = "Search mail",
  showToolbar = true,
  selectedId,
  onSelect,
  maxHeight = 380,
  className,
}: GmailInboxProps) {
  const currentTab = activeTab ?? tabs[0];

  return (
    <div
      className={cn("border border-border rounded-lg overflow-hidden bg-card", className)}
    >
      {/* Search */}
      <div className="px-4 py-3 border-b border-border flex items-center gap-3">
        <Inbox className="w-5 h-5 text-red-500 shrink-0" />
        <div className="flex-1 min-w-0 flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted">
          <Search className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
          <span className="text-xs text-muted-foreground truncate">
            {searchPlaceholder}
          </span>
        </div>
      </div>

      {/* Toolbar */}
      {showToolbar && (
        <div className="px-4 py-2 border-b border-border flex items-center gap-3 text-muted-foreground">
          <span className="w-3.5 h-3.5 rounded-sm border border-current shrink-0" />
          <RefreshCw className="w-3.5 h-3.5" />
          <MoreVertical className="w-3.5 h-3.5" />
          <span className="ml-auto text-xs">
            1–{threads.length} of {threads.length}
          </span>
        </div>
      )}

      {/* Category tabs */}
      {tabs.length > 0 && (
        <div className="flex border-b border-border">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => onTabChange?.(tab)}
              className={cn(
                "px-4 py-2 text-xs font-medium border-b-2 transition-colors",
                tab === currentTab
                  ? "border-blue-500 text-blue-600 dark:text-blue-400"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      )}

      {/* Threads */}
      <div className="overflow-auto divide-y divide-border" style={{ maxHeight: `${maxHeight}px` }}>
        {threads.map((thread, i) => {
          const selected = selectedId != null && thread.id === selectedId;
          const interactive = Boolean(onSelect);
          return (
            <div
              key={thread.id ?? i}
              onClick={() => onSelect?.(thread)}
              role={interactive ? "button" : undefined}
              tabIndex={interactive ? 0 : undefined}
              className={cn(
                "flex items-center gap-3 px-4 py-2.5 transition-colors",
                interactive && "cursor-pointer",
                "hover:bg-muted/40",
                thread.unread ? "bg-card" : "bg-muted/20",
                selected && "bg-blue-500/10"
              )}
            >
              <span className="w-3.5 h-3.5 rounded-sm border border-muted-foreground/40 shrink-0" />
              <Star
                className={cn(
                  "w-4 h-4 shrink-0",
                  thread.starred
                    ? "text-amber-400 fill-amber-400"
                    : "text-muted-foreground/40"
                )}
              />

              <span
                className={cn(
                  "w-36 shrink-0 truncate text-sm",
                  thread.unread ? "font-semibold" : "text-muted-foreground"
                )}
              >
                {thread.sender}
                {thread.count != null && thread.count > 1 && (
                  <span className="text-muted-foreground font-normal"> {thread.count}</span>
                )}
              </span>

              <span className="flex-1 min-w-0 truncate text-sm">
                {thread.labels?.map((label) => (
                  <span
                    key={label}
                    className="mr-2 px-1.5 py-0.5 rounded bg-muted text-[10px] font-medium text-muted-foreground"
                  >
                    {label}
                  </span>
                ))}
                <span className={cn(thread.unread && "font-semibold")}>
                  {thread.subject}
                </span>
                {thread.snippet && (
                  <span className="text-muted-foreground font-normal">
                    {" "}– {thread.snippet}
                  </span>
                )}
              </span>

              {thread.hasAttachment && (
                <Paperclip className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
              )}
              <span
                className={cn(
                  "w-16 text-right text-xs shrink-0",
                  thread.unread ? "font-semibold" : "text-muted-foreground"
                )}
              >
                {thread.date}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
