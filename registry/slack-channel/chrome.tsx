import { cn } from "@/lib/utils";

/**
 * Slack channel view: messages with avatars, reactions, and thread counts.
 *
 * Harvested from workshops-hub `programming-llms/.../mockups/SlackMockup.tsx`.
 * The original shipped two named fixtures (`productionHellMessages`,
 * `successMessages`) in the same file as the component; those now live in
 * `demo.tsx` so the chrome carries no scenario.
 */

export interface SlackReaction {
  emoji: string;
  count: number;
}

export interface SlackMessage {
  id?: string;
  /** Emoji or a single letter — rendered in a rounded square. */
  avatar: string;
  name: string;
  time: string;
  text: string;
  reactions?: SlackReaction[];
  /** Reply count. Omit for no thread line. */
  replies?: number;
}

export interface SlackChannelProps {
  channel: string;
  messages: SlackMessage[];
  /** Stagger the messages in on mount. */
  animate?: boolean;
  /** Milliseconds between staggered messages. */
  stagger?: number;
  className?: string;
}

export default function SlackChannel({
  channel,
  messages,
  animate = false,
  stagger = 150,
  className,
}: SlackChannelProps) {
  return (
    <div
      className={cn("border border-border rounded-lg overflow-hidden bg-card", className)}
    >
      <div className="bg-muted px-4 py-3 border-b border-border flex items-center gap-2">
        <span className="text-muted-foreground">#</span>
        <span className="font-medium text-sm">{channel}</span>
      </div>

      <div className="divide-y divide-border">
        {messages.map((message, idx) => (
          <div
            key={message.id ?? idx}
            className={cn(
              "p-4 hover:bg-muted/30 transition-colors",
              animate && "animate-fade-in opacity-0"
            )}
            style={animate ? { animationDelay: `${idx * stagger}ms` } : undefined}
          >
            <div className="flex gap-3">
              <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center text-lg shrink-0">
                {message.avatar}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="font-medium text-sm">{message.name}</span>
                  <span className="text-xs text-muted-foreground">{message.time}</span>
                </div>
                <p className="text-sm text-foreground/90 leading-relaxed">{message.text}</p>

                {message.reactions && message.reactions.length > 0 && (
                  <div className="flex gap-1 mt-2">
                    {message.reactions.map((reaction, rIdx) => (
                      <span
                        key={rIdx}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-muted text-xs"
                      >
                        {reaction.emoji} {reaction.count}
                      </span>
                    ))}
                  </div>
                )}

                {message.replies != null && message.replies > 0 && (
                  <button
                    type="button"
                    className="mt-2 text-xs text-blue-500 hover:underline"
                  >
                    {message.replies} {message.replies === 1 ? "reply" : "replies"}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
