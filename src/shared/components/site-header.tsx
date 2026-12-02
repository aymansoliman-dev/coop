import { NavUser } from "@/shared/components/nav-user";
import { NotificationsBox } from "@/features/notifications/components/notifications-box";
import { SidebarTrigger } from "@/shared/components/ui/sidebar";
import { useHeaderTitle } from "@/shared/hooks/use-header-title";
import { Button } from "@/shared/components/ui/button";

export function SiteHeader() {
  const title = useHeaderTitle();

  return (
    <header className="z-50 h-(--header-height) flex justify-between border-b transition-[width,height] ease-linear overflow-hidden">
      <SidebarTrigger
        className="aspect-square p-6"
        style={{ borderRight: "1px solid var(--border)" }}
      />
      <Button
        variant="ghost"
        tabIndex={-1}
        className="h-full p-0 mr-auto"
        style={{ borderRight: "1px solid var(--border)" }}
      >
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
