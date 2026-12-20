import { NavUser } from "@/shared/components/nav-user";
import { NotificationsBox } from "@/features/notifications/components/notifications-box";
import { SidebarTrigger } from "@/shared/components/ui/sidebar";
import { useHeaderTitle } from "@/shared/hooks/use-header-title";
import { Button } from "@/shared/components/ui/button";

export function SiteHeader() {
  const title = useHeaderTitle();

  return (
    <header className="z-50 flex h-(--header-height) justify-between overflow-hidden border-b md:border-l md:rounded-bl-4xl bg-background text-foreground transition-[width,height] ease-linear">
      <SidebarTrigger
        className="h-full w-12 rounded-none"
        style={{
          borderRight: "1px solid var(--border)",
        }}
      />
      <Button variant="ghost" tabIndex={-1} className="h-full p-0 mr-auto">
        {title}
      </Button>
      {/*  */}
      <div className="flex">
        <NotificationsBox />
        <NavUser />
      </div>
    </header>
  );
}
