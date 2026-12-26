"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  type LucideIcon,
  LayoutDashboardIcon,
  BoxesIcon,
  BoxIcon,
  CircleHelpIcon,
  DatabaseIcon,
  FileChartColumnIcon,
  FileIcon,
  SearchIcon,
  User2Icon,
  UserRoundGroupIcon,
  UsersRoundCollaborationIcon,
} from "lucide-react";
import { useProject } from "@/features/projects/hooks/use-project";
import { useProfile } from "@/features/profiles/hooks/use-profile";

type PageConfig = {
  title: string;
  Icon: LucideIcon;
  strokeWidth?: number;
};

const PAGE_CONFIG: Record<string, PageConfig> = {
  dashboard: {
    title: "Dashboard",
    Icon: LayoutDashboardIcon,
  },
  projects: {
    title: "Projects",
    Icon: BoxesIcon,
    strokeWidth: 1.5,
  },
  "collaboration-requests": {
    title: "Collaboration Requests",
    Icon: UsersRoundCollaborationIcon,
  },
  team: {
    title: "Team",
    Icon: UserRoundGroupIcon,
  },
  "data-library": {
    title: "Data Library",
    Icon: DatabaseIcon,
  },
  reports: {
    title: "Reports",
    Icon: FileChartColumnIcon,
  },
  "word-assistant": {
    title: "Word Assistant",
    Icon: FileIcon,
  },
  search: {
    title: "Search",
    Icon: SearchIcon,
  },
  help: {
    title: "Help",
    Icon: CircleHelpIcon,
  },
} satisfies Record<string, PageConfig>;

export function useHeaderTitle() {
  const pathname = usePathname();

  const segments = pathname.split("/").filter(Boolean);
  const currentPage = segments.at(-1) || "home";

  if (segments[0] === "project" && segments.length >= 2) {
    return <ProjectTitle />;
  }

  if (segments[0] === "profile" && segments.length >= 2) {
    return <ProfileTitle />;
  }

  return <PageTitle page={currentPage} />;
}

function ProjectTitle() {
  const { data: project } = useProject();

  if (!project) return null;

  return (
    <HeaderLink href={`/project/${project.id}`}>
      {project.logo ? (
        <Image
          src={project.logo}
          alt=""
          width={16}
          height={16}
          unoptimized
          className="size-4 shrink-0 object-cover"
        />
      ) : (
        <BoxIcon
          color={project.theme}
          fill={project.theme}
          size={16}
          strokeWidth={1}
          className="shrink-0 stroke-foreground"
        />
      )}

      <span>{project.name}</span>
    </HeaderLink>
  );
}

function ProfileTitle() {
  const { data: profile } = useProfile();

  if (!profile) return null;

  return (
    <HeaderLink href={`/profile/${profile.id}`}>
      <User2Icon size={16} />
      <span>{profile.name}</span>
    </HeaderLink>
  );
}

function PageTitle({ page }: { page: string }) {
  const config = PAGE_CONFIG[page as keyof typeof PAGE_CONFIG];

  const title =
    config?.title ??
    page.charAt(0).toUpperCase() + page.slice(1).replace(/-/g, " ");

  return (
    <HeaderLink href={`/${page}`}>
      {config && (
        <config.Icon size={16} strokeWidth={config.strokeWidth ?? 2} />
      )}
      <span>{title}</span>
    </HeaderLink>
  );
}
function HeaderLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="flex h-full w-full items-center gap-2 pl-3 pr-5"
    >
      {children}
    </Link>
  );
}
