import type { ReactNode } from "react";
import Image from "next/image";
import { BoxIcon } from "lucide-react";
import { CommandItem } from "@/shared/components/ui/command";
import type { Project } from "@/features/projects/types";

export function ProjectInvitationEntry({
  project,
  action,
  disabled = false,
  keywords,
}: {
  project: Project;
  action?: ReactNode;
  disabled?: boolean;
  keywords?: string[];
}) {
  return (
    <CommandItem value={project.name} disabled={disabled} keywords={keywords}>
      {project.logo ? (
        <Image
          src={project.logo}
          alt={project.name}
          width={16}
          height={16}
          unoptimized
          className="shrink-0 object-cover"
        />
      ) : (
        <BoxIcon
          size={16}
          strokeWidth={1}
          className="shrink-0 stroke-foreground"
        />
      )}
      <span>{project.name}</span>
      {action && <div className="ml-auto">{action}</div>}
    </CommandItem>
  );
}
