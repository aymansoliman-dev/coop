import { CircleCheckIcon } from "lucide-react";
import { CommandGroup } from "@/shared/components/ui/command";
import { ProjectInvitationEntry } from "@/features/collaborations/components/project-invitation-entry";
import type { Project } from "@/features/projects/types";

export function AcceptedRequestsGroup({ projects }: { projects: Project[] }) {
  return (
    <CommandGroup
      heading={
        <span className="flex items-center gap-2">
          <CircleCheckIcon size={12} className="text-green-500/70" />
          <span>Accepted requests</span>
        </span>
      }
      className="*:cursor-not-allowed"
    >
      {projects.map((project) => (
        <ProjectInvitationEntry
          key={project.id}
          project={project}
          disabled
          keywords={["accepted"]}
        />
      ))}
    </CommandGroup>
  );
}
