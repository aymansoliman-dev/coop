import { DatabaseIcon, FileChartColumnIcon, FileIcon } from "lucide-react";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
} from "@/shared/components/ui/sidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";

const documents = [
  {
    title: "Data Library",
    url: "/data-library",
    icon: <DatabaseIcon />,
  },
  {
    title: "Reports",
    url: "/reports",
    icon: <FileChartColumnIcon />,
  },
  {
    title: "Word Assistant",
    url: "/word-assistant",
    icon: <FileIcon />,
  },
];

export function Documents() {
  const pathname = usePathname();

  return (
    <SidebarGroup className="p-0">
      <SidebarGroupContent>
        <SidebarMenu>
          {documents.map((document) => (
            <SidebarMenuButton
              key={document.title}
              tooltip={document.title}
              className="p-0 gap-0"
              render={<Link href={document.url} />}
              isActive={document.url === pathname}
            >
              <div className="w-(--header-height) p-4">{document.icon}</div>
              <span className="group-data-[collapsible=icon]:hidden grow h-full flex items-center">
                {document.title}
              </span>
            </SidebarMenuButton>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
