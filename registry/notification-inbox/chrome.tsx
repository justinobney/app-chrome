import { Calendar, Mail, Bell, MessageSquare, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Notification-centre panel — the "you wake up to this" shell.
 *
 * Harvested from workshops-hub `ai-assistant/.../scenes/MorningChaosScene.tsx`,
 * where the list was a module-level `const notifications` inside the scene.
 */

export type NotificationKind = "calendar" | "email" | "reminder" | "message" | "alert";

export interface InboxNotification {
  id?: string;
  kind: NotificationKind;
  text: string;
  /** Free-form; rendered as-is so you control the format. */
  time: string;
}

export interface NotificationInboxProps {
  title?: string;
  notifications: InboxNotification[];
  /** Right-hand pill, e.g. "5 unread". Pass null to hide. */
  badge?: string | null;
  /** Index rendered as focused/most-recent. -1 for none. */
  activeIndex?: number;
  onSelect?: (notification: InboxNotification, index: number) => void;
  className?: string;
}

const KIND_STYLE: Record<NotificationKind, { wrap: string; Icon: typeof Calendar }> = {
  calendar: { wrap: "bg-blue-500/10 text-blue-500", Icon: Calendar },
  email: { wrap: "bg-amber-500/10 text-amber-500", Icon: Mail },
  reminder: { wrap: "bg-purple-500/10 text-purple-500", Icon: Bell },
  message: { wrap: "bg-emerald-500/10 text-emerald-500", Icon: MessageSquare },
  alert: { wrap: "bg-rose-500/10 text-rose-500", Icon: AlertTriangle },
};

export default function NotificationInbox({
  title = "Notifications",
  notifications,
  badge,
  activeIndex = 0,
  onSelect,
  className,
}: NotificationInboxProps) {
  return (
    <div
      className={cn(
        "border border-border rounded-lg overflow-hidden bg-card",
        className
      )}
    >
      <div className="bg-muted px-4 py-3 border-b border-border flex items-center justify-between">
        <span className="font-medium text-sm">{title}</span>
        {badge && (
          <span className="text-xs bg-destructive/20 text-destructive px-2 py-0.5 rounded-full">
            {badge}
          </span>
        )}
      </div>

      <div className="p-2">
        {notifications.map((n, i) => {
          const { wrap, Icon } = KIND_STYLE[n.kind] ?? KIND_STYLE.alert;
          const interactive = Boolean(onSelect);
          return (
            <div
              key={n.id ?? i}
              onClick={() => onSelect?.(n, i)}
              role={interactive ? "button" : undefined}
              tabIndex={interactive ? 0 : undefined}
              className={cn(
                "flex items-start gap-3 p-3 rounded-lg transition-colors",
                i === activeIndex && "bg-muted/50",
                interactive && "cursor-pointer hover:bg-muted/70"
              )}
            >
              <div className={cn("p-2 rounded-full shrink-0", wrap)}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm truncate">{n.text}</p>
                <p className="text-xs text-muted-foreground">{n.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
