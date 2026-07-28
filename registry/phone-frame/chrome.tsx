import type { ReactNode } from "react";
import { SignalHigh, Wifi, BatteryFull } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Phone device frame — a wrapper, like `browser-window`, but for the pocket.
 *
 * **The missing device category.** Everything else in the registry is a desktop
 * window except `recorder-device`. A founder's capture and interrupts happen on
 * a phone, and no stock mockup here could hold them. This frame knows nothing
 * about its contents: pass a lock screen, an iMessage thread, an app — anything
 * — as `children`.
 *
 * The recognisable parts are the frame, so they are the whole component: the
 * rounded bezel, the dynamic island, the status bar, and the home indicator.
 * Content is yours.
 */

export interface PhoneFrameProps {
  children?: ReactNode;
  /** Status-bar clock. */
  time?: string;
  /** `island` = pill, `notch` = wide notch, `none` = clean top. */
  topStyle?: "island" | "notch" | "none";
  /** Status-bar glyph colour — dark on a light screen, light on a dark one. */
  statusTone?: "dark" | "light";
  showStatusBar?: boolean;
  showHomeIndicator?: boolean;
  /** Screen background behind `children`. Tailwind class or leave to children. */
  screenClassName?: string;
  /** Device width in px; height follows the phone ratio. */
  width?: number;
  className?: string;
}

export default function PhoneFrame({
  children,
  time = "9:41",
  topStyle = "island",
  statusTone = "dark",
  showStatusBar = true,
  showHomeIndicator = true,
  screenClassName,
  width = 300,
  className,
}: PhoneFrameProps) {
  const height = Math.round(width * 2.06);
  const ink = statusTone === "dark" ? "text-zinc-900" : "text-white";

  return (
    <div
      className={cn(
        "relative bg-zinc-900 shadow-2xl ring-1 ring-black/50 shrink-0",
        className
      )}
      style={{ width: `${width}px`, height: `${height}px`, borderRadius: `${width * 0.15}px`, padding: `${width * 0.03}px` }}
    >
      {/* Screen */}
      <div
        className={cn("relative h-full w-full overflow-hidden flex flex-col", screenClassName ?? "bg-card")}
        style={{ borderRadius: `${width * 0.12}px` }}
      >
        {/* Status bar */}
        {showStatusBar && (
          <div className={cn("relative z-20 flex items-center justify-between px-6 pt-3 pb-1 shrink-0", ink)}>
            <span className="text-[13px] font-semibold tabular-nums">{time}</span>
            <span className="flex items-center gap-1">
              <SignalHigh className="w-3.5 h-3.5" />
              <Wifi className="w-3.5 h-3.5" />
              <BatteryFull className="w-4 h-4" />
            </span>
          </div>
        )}

        {/* Dynamic island / notch */}
        {topStyle !== "none" && (
          <div
            className={cn(
              "absolute top-2 left-1/2 -translate-x-1/2 z-30 bg-black",
              topStyle === "island" ? "rounded-full" : "rounded-b-2xl"
            )}
            style={
              topStyle === "island"
                ? { width: `${width * 0.3}px`, height: `${width * 0.09}px` }
                : { width: `${width * 0.5}px`, height: `${width * 0.075}px`, top: 0 }
            }
          />
        )}

        {/* Content */}
        <div className="relative z-10 flex-1 min-h-0 overflow-y-auto">{children}</div>

        {/* Home indicator */}
        {showHomeIndicator && (
          <div className="relative z-20 flex justify-center py-2 shrink-0">
            <span
              className={cn("rounded-full", statusTone === "dark" ? "bg-zinc-900/80" : "bg-white/80")}
              style={{ width: `${width * 0.35}px`, height: `${width * 0.014}px` }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
