import { Button } from "@/shared/components/ui/button";
import { CommandGroup } from "@/shared/components/ui/command";
import { Spinner } from "@/shared/components/ui/spinner";
import { UserPlus2Icon } from "lucide-react";
import { ProjectInvitationEntry } from "@/features/collaborations/components/project-invitation-entry";
import { useSendCollaborationRequest } from "@/features/collaborations/hooks/use-send-collaboration-request";
import type { Project } from "@/features/projects/types";

export function InvitableProjectsGroup({ projects }: { projects: Project[] }) {
  const {
    mutate: sendCollaborationRequest,
    isPending,
    variables: sendingProjectId,
  } = useSendCollaborationRequest();

  return (
    <CommandGroup>
      {projects.map((project) => (
        <ProjectInvitationEntry
          key={project.id}
          project={project}
          action={
            <Button
              size="icon-sm"
              aria-label={`Invite ${project.name} to the project`}
              disabled={isPending}
              onClick={(event) => {
                event.stopPropagation();
                sendCollaborationRequest(project.id);
              }}
            >
              {isPending && sendingProjectId === project.id ? (
                <Spinner />
              ) : (
                <UserPlus2Icon />
              )}
            </Button>
          }
        />
      ))}
    </CommandGroup>
  );
}
