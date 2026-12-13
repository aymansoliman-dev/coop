import { type RegisterableHotkey, useHotkey } from "@tanstack/react-hotkeys";
import { Kbd } from "./ui/kbd";
import { cn } from "cn";

type KBDProps = Omit<React.ComponentPropsWithoutRef<typeof Kbd>, "children"> & {
  children: string;
  action?: () => void;
  enabled?: boolean;
};

export function KBD({
  children,
  className,
  action,
  enabled = true,
  ...props
}: KBDProps) {
  const hotkey = children.replace(/\s+/g, "") as RegisterableHotkey;

  useHotkey(hotkey, () => action?.(), {
    ignoreInputs: true,
    preventDefault: true,
    conflictBehavior: "allow",
    enabled: enabled && Boolean(action),
  });

  return (
    <Kbd className={cn(className)} {...props}>
      {children}
    </Kbd>
  );
}
