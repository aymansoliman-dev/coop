"use client";

import * as React from "react";

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
} from "@/shared/components/ui/sidebar";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SearchIcon, CircleHelpIcon } from "lucide-react";
import { AppGeneralSettings } from "@/shared/components/app-general-settings";

const items = [
  {
    title: "Search",
    url: "/search",
    icon: <SearchIcon />,
  },
  {
    element: <AppGeneralSettings key="general-settings" />,
  },
  // {
  //   title: "Get Help",
  //   url: "/help",
  //   icon: <CircleHelpIcon />,
  // },
];

export function NavSecondary({
  ...props
}: {} & React.ComponentPropsWithoutRef<typeof SidebarGroup>) {
  const pathname = usePathname();

  return (
    <SidebarGroup {...props} className="p-0">
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map(
            (item) =>
              item.element ?? (
                <SidebarMenuButton
                  key={item.title}
                  tooltip={item.title}
                  className="p-0 gap-0"
                  render={<Link href={item.url} />}
                  isActive={item.url === pathname}
                >
                  <div className="w-(--header-height) p-4">{item.icon}</div>
                  <span className="grow h-full flex items-center group-data-[collapsible=icon]:hidden">
                    {item.title}
                  </span>
                </SidebarMenuButton>
              ),
          )}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
