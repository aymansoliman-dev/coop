import { BellIcon } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import { useNotifications } from "@/features/notifications/hooks/use-notifications";
import { NotificationsIcon } from "@/assets/icons";
import { useNotificationsStore } from "@/features/notifications/stores/notifications-store";
import { Button } from "@/shared/components/ui/button";
import { Skeleton } from "@/shared/components/ui/skeleton";

type Notification = {
  id: string;
  message: string;
  actor: string;
  receiver: string;
  createdAt: string;
  read: boolean;
};

export function NotificationsBox() {
  const open = useNotificationsStore((s) => s.open);
  const setOpen = useNotificationsStore((s) => s.setOpen);
  const {
    data: notifications = [],
    isPending,
    isError,
  } = useNotifications();

  return (
    <div className="h-full aspect-square border-l">
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger
          className="p-0 h-full w-full flex items-center justify-center"
          render={
            <Button variant="ghost" className="p-0">
              <NotificationsIcon
                hasNew={notifications.some((n: Notification) => !n.read)}
                filled={open}
              />
            </Button>
          }
        ></DropdownMenuTrigger>
        <DropdownMenuContent
          className="min-w-64"
          side="bottom"
          align="end"
          sideOffset={1}
        >
          <DropdownMenuGroup>
            {isPending ? (
              <div
                role="status"
                aria-label="Loading notifications"
                className="flex flex-col gap-2.5 px-4 py-3"
              >
                <span className="sr-only">Loading notifications…</span>
                {[0, 1, 2].map((index) => (
                  <div
                    key={index}
                    aria-hidden="true"
                    className="flex items-center gap-2.5"
                  >
                    <Skeleton className="size-2 shrink-0 rounded-full" />
                    <Skeleton className="h-4 flex-1 rounded-sm" />
                  </div>
                ))}
              </div>
            ) : isError ? (
              <p className="px-4 py-3 text-sm text-muted-foreground">
                Could not load notifications.
              </p>
            ) : notifications.length === 0 ? (
              <div className="flex flex-col items-center gap-1 px-5 py-6 text-center">
                <span className="mb-2 flex size-10 items-center justify-center rounded-xl border border-border bg-accent text-accent-foreground">
                  <BellIcon
                    aria-hidden="true"
                    className="size-4.5"
                    strokeWidth={1.5}
                  />
                </span>
                <p className="text-sm font-medium">You&apos;re all caught up</p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Updates about your projects and requests will show up here.
                </p>
              </div>
            ) : (
              notifications.map((notification: Notification) => (
                <div
                  key={notification.id}
                  className="px-4 py-2 text-sm text-muted-foreground"
                >
                  {notification.message}
                </div>
              ))
            )}
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
