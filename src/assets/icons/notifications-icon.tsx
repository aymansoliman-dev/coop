import * as React from "react";
import { MailIcon, MailOpenIcon, type LucideIcon } from "lucide-react";
import { cn } from "@/shared/lib/utils";

export interface NotificationIconProps extends Omit<
  React.ComponentPropsWithoutRef<"span">,
  "color"
> {
  /** Icon shown normally. Any lucide-react icon. Defaults to MailIcon (closed envelope). */
  icon?: LucideIcon;
  /** Icon shown while `filled` is true. Any lucide-react icon. Defaults to MailOpenIcon (open envelope). */
  filledIcon?: LucideIcon;
  /** Icon size in pixels, any CSS size ("1.5rem"), or "full" to fill the parent. Defaults to 24. */
  size?: number | string;
  /** Stroke color. Defaults to currentColor (the surrounding text color). */
  color?: string;
  /** Line thickness. Defaults to 2. */
  strokeWidth?: number | string;
  /** Switch to the open-envelope icon (`filledIcon`). Defaults to false (closed envelope). */
  filled?: boolean;
  /** Fill color of the icon. "none" (default) is an outline; pass any color to fill it. */
  fill?: string;
  /** Show the dot over the top-right corner. Hidden when false. */
  hasNew?: boolean;
  /** Dot color. Any CSS color, including var(--destructive). Defaults to red (#ef4444). */
  dotColor?: string;
  /** Pulse a lighter copy of the dot behind it while `hasNew` is true. Defaults to true. */
  pulse?: boolean;
}

/**
 * Notifications icon built on native lucide-react icons: a closed envelope
 * (MailIcon) normally and an open envelope (MailOpenIcon) when `filled` is
 * true, with an optional dot on its top-right corner and a pulse behind it.
 *
 * `color`, `strokeWidth` and `fill` behave exactly as they do on any lucide
 * icon. `filled` does not color anything in; it only swaps the glyph, so the
 * icon stays an outline either way. Pass `fill` if you also want a solid color.
 *
 * The dot is a small round span positioned at the top-right corner of the
 * icon's box. Its diameter is about 35% of the icon size, so it scales with
 * `size`. Pulse: a second span of the same size and color, at half opacity,
 * sits behind the dot and uses Tailwind's `animate-ping`; `motion-reduce`
 * turns it off for people who ask their OS for reduced motion. A parent with
 * `overflow-hidden` will clip the pulse.
 *
 * Pass `icon` and `filledIcon` to use other lucide icons. `className` goes on
 * the wrapper, so text color utilities work as usual.
 */
export const NotificationsIcon = React.forwardRef<
  HTMLSpanElement,
  NotificationIconProps
>(
  (
    {
      icon = MailIcon,
      filledIcon = MailOpenIcon,
      size = 24,
      color = "currentColor",
      strokeWidth = 2,
      filled = false,
      fill = "none",
      hasNew = false,
      dotColor = "#ef4444",
      pulse = true,
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const dimension = size === "full" ? "100%" : size;
    const Icon = filled ? filledIcon : icon;

    return (
      <span
        ref={ref}
        aria-hidden="true"
        className={cn("relative inline-flex shrink-0", className)}
        style={{ width: dimension, height: dimension, ...style }}
        {...props}
      >
        {/* Centered icon */}
        <span className="absolute inset-0 flex items-center justify-center">
          <Icon
            size="100%"
            color={color}
            strokeWidth={strokeWidth}
            fill={fill}
          />
        </span>

        {/* Notification indicator */}
        {hasNew && (
          <span
            className="absolute right-0 top-0 z-10"
            style={{
              width: "30%",
              height: "30%",
            }}
          >
            {pulse && (
              <span
                className="absolute inset-0 rounded-full opacity-50 animate-ping motion-reduce:animate-none"
                style={{ backgroundColor: dotColor }}
              />
            )}

            <span
              className="absolute inset-0 rounded-full"
              style={{ backgroundColor: dotColor }}
            />
          </span>
        )}
      </span>
    );
  },
);

NotificationsIcon.displayName = "NotificationsIcon";

export default NotificationsIcon;
