import { Button } from "@/shared/components/ui/button";
import { CommandGroup } from "@/shared/components/ui/command";
import { Spinner } from "@/shared/components/ui/spinner";
import { ClockIcon, Undo2Icon } from "lucide-react";
import { ProjectInvitationEntry } from "@/features/collaborations/components/project-invitation-entry";
import { useCancelCollaborationRequest } from "@/features/collaborations/hooks/use-cancel-collaboration-request";
import type { Project } from "@/features/projects/types";

export type PendingProject = {
  project: Project;
  requestId: string;
};

export function PendingRequestsGroup({
  projects,
}: {
  projects: PendingProject[];
}) {
  const {
    mutate: cancelCollaborationRequest,
    isPending,
    variables: cancelingRequestId,
  } = useCancelCollaborationRequest();

  return (
    <CommandGroup
      heading={
        <span className="flex items-center gap-2">
          <ClockIcon size={12} className="text-yellow-500/70" />
          <span>Pending requests</span>
        </span>
      }
    >
      {projects.map(({ project, requestId }) => (
        <ProjectInvitationEntry
          key={project.id}
          project={project}
          keywords={["pending", "request"]}
          action={
            <Button
              size="icon-sm"
              aria-label={`Cancel invitation to ${project.name}`}
              disabled={isPending}
              onClick={(event) => {
                event.stopPropagation();
                cancelCollaborationRequest(requestId);
              }}
            >
              {isPending && cancelingRequestId === requestId ? (
                <Spinner />
              ) : (
                <Undo2Icon />
              )}
            </Button>
          }
        />
      ))}
    </CommandGroup>
  );
}
