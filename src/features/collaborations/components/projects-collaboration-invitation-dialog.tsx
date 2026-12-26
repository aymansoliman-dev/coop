import { useMemo, useState } from "react";
import { UserPlus2Icon } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandInput,
  CommandList,
  CommandSeparator,
} from "@/shared/components/ui/command";
import { AcceptedRequestsGroup } from "@/features/collaborations/components/accepted-requests-group";
import { InvitableProjectsGroup } from "@/features/collaborations/components/invitable-projects-group";
import {
  PendingRequestsGroup,
  type PendingProject,
} from "@/features/collaborations/components/pending-requests-group";
import { RejectedRequestsGroup } from "@/features/collaborations/components/rejected-requests-group";
import { useSentCollaborationRequests } from "@/features/collaborations/hooks/use-sent-collaboration-requests";
import type { CollaborationRequest } from "@/features/collaborations/types";
import { useProjects } from "@/features/projects/hooks/use-projects";
import type { Project } from "@/features/projects/types";

export function ProjectsCollaborationInvitationDialog() {
  const { data: myProjects = [] } = useProjects();
  const { data: collaborationRequests = [] } = useSentCollaborationRequests();
  const [open, setOpen] = useState(false);

  const { invitable, pending, accepted, rejected } = useMemo(() => {
    const requestByProjectId = new Map<string, CollaborationRequest>();
    for (const request of collaborationRequests) {
      requestByProjectId.set(request.project_id, request);
    }

    const invitable: Project[] = [];
    const pending: PendingProject[] = [];
    const accepted: Project[] = [];
    const rejected: Project[] = [];

    const ownedProjects = myProjects.filter(
      (project) => project.role === "owner",
    );

    for (const project of ownedProjects) {
      const request = requestByProjectId.get(project.id);

      if (!request) {
        invitable.push(project);
      } else if (request.status === "pending") {
        pending.push({ project, requestId: request.id });
      } else if (request.status === "accepted") {
        accepted.push(project);
      } else if (request.status === "rejected") {
        rejected.push(project);
      }
    }

    return { invitable, pending, accepted, rejected };
  }, [myProjects, collaborationRequests]);

  const hasInvitable = invitable.length > 0;
  const hasPending = pending.length > 0;
  const hasAccepted = accepted.length > 0;

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <UserPlus2Icon />
        <span className="sm:hidden text-xs">Invite to project</span>
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <Command>
          <CommandInput placeholder="Type a project name or search..." />
          <CommandList>
            <CommandEmpty>No projects found.</CommandEmpty>
            {hasInvitable && <InvitableProjectsGroup projects={invitable} />}
            {hasPending && (
              <>
                {hasInvitable && <CommandSeparator />}
                <PendingRequestsGroup projects={pending} />
              </>
            )}
            {hasAccepted && (
              <>
                {(hasInvitable || hasPending) && <CommandSeparator />}
                <AcceptedRequestsGroup projects={accepted} />
              </>
            )}
            {rejected.length > 0 && (
              <>
                {(hasInvitable || hasPending || hasAccepted) && (
                  <CommandSeparator />
                )}
                <RejectedRequestsGroup projects={rejected} />
              </>
            )}
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}
