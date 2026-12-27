"use client";

import {
  LayoutDashboardIcon,
  UserRoundGroupIcon,
  BoxesIcon,
  UsersRoundCollaborationIcon,
} from "lucide-react";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
} from "@/shared/components/ui/sidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboardIcon,
  },
  {
    title: "Projects",
    url: "/projects",
    icon: BoxesIcon,
    strokeWidth: 1.5,
  },
  {
    title: "Collaboration Requests",
    url: "/collaboration-requests",
    icon: UsersRoundCollaborationIcon,
  },
  // {
  //   title: "Team",
  //   url: "/team",
  //   icon: UserRoundGroupIcon,
  // },
];

export function NavMain() {
  const pathname = usePathname();

  return (
    <SidebarGroup className="p-0">
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuButton
              key={item.title}
              tooltip={item.title}
              className="p-0 gap-0"
              render={<Link href={item.url} />}
              isActive={item.url === pathname}
            >
              <div className="w-(--header-height) p-4">
                <item.icon strokeWidth={item.strokeWidth ?? 2} />
              </div>
              <span className="group-data-[collapsible=icon]:hidden grow h-full flex items-center">
                {item.title}
              </span>
            </SidebarMenuButton>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
