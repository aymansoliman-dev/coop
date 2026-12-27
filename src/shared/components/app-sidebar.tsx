"use client";

import * as React from "react";

import { NavMain } from "@/shared/components/nav-main";
import { Documents } from "@/shared/components/documents";
import { NavSecondary } from "@/shared/components/nav-secondary";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenuButton,
} from "@/shared/components/ui/sidebar";
import { LogOutIcon } from "lucide-react";
import Image from "next/image";
import coop from "../../../public/coop.svg";
import { NewProjectForm } from "@/features/projects/components/new-project-form";
import { useLogout } from "@/features/auth/hooks/use-logout";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { mutate: logout } = useLogout();

  return (
    // add collapsible to settings
    <Sidebar className="select-none" collapsible="icon" {...props}>
      <SidebarHeader className="flex-row items-center gap-4 h-12 px-3 overflow-hidden">
        {/*<CommandIcon className="size-5!"*/}
        <Image
          src={coop}
          width={80}
          height={80}
          alt="coop logo"
          loading="eager"
        />
      </SidebarHeader>
      <SidebarContent>
        <NavMain />
        {/*<Documents />*/}
        <NewProjectForm />
        <NavSecondary />
        <SidebarFooter className="gap-0">
          <SidebarMenuButton
            className="p-0 gap-0"
            tooltip="Logout"
            onClick={() => logout()}
          >
            <div className="w-12 p-4">
              <LogOutIcon />
            </div>
            <span className="group-data-[collapsible=icon]:hidden h-full grow flex items-center">
              Logout
            </span>
          </SidebarMenuButton>
        </SidebarFooter>
      </SidebarContent>
    </Sidebar>
  );
}
