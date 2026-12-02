"use client";

import { ProjectsIcon } from "@/assets/icons";
import { LayoutDashboardIcon } from "@/assets/icons/layout-dashboard-icon";
import { CollaboratorIcon } from "@/assets/icons/role-icon";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
} from "@/shared/components/ui/sidebar";
import { UsersIcon } from "lucide-react";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: <LayoutDashboardIcon />,
  },
  {
    title: "Projects",
    url: "/projects",
    icon: <ProjectsIcon />,
  },
  {
    title: "Team",
    url: "/team",
    icon: <CollaboratorIcon />,
  },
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
              <div className="w-(--header-height) p-4">{item.icon}</div>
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
