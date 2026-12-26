import {
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "@/shared/components/ui/avatar";
import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
} from "@/shared/components/ui/hover-card";
import { CountryPreview } from "@/shared/components/ui/country-flag";
import { avatarFallbackText } from "@/shared/lib/utils";
import { AcceptCollaborationRequestButton } from "./accept-collaboration-request-button";
import { RejectCollaborationRequestButton } from "./reject-collaboration-request-button";
import { useProject } from "@/features/projects/hooks/use-project";
import Link from "next/link";

export function ProjectCollaborationRequestActions() {
  const { data: project } = useProject();

  if (!project?.collaboration_request_id) return null;

  return (
    <div className="px-4 sm:px-5 md:px-6 lg:px-8">
      <div>
        <HoverCard>
          <HoverCardTrigger
            render={
              <Link
                href={`/profile/${project.owner_id}`}
                aria-label={`View ${project.owner.name}'s profile`}
                className="inline-flex w-fit items-center gap-2 py-2 pl-0 pr-1.5"
              />
            }
          >
            <Avatar className="rounded-lg overflow-hidden border">
              <AvatarImage
                src={project.owner.avatar ?? undefined}
                alt={project.owner.name}
              />
              <AvatarFallback>
                {avatarFallbackText(project.owner.name)}
              </AvatarFallback>
            </Avatar>
            <span>{project.owner.name}</span>
          </HoverCardTrigger>
          <HoverCardContent side="top" className="p-0 flex w-fit pr-2">
            <div className="flex gap-1 items-center">
              <Avatar className="size-14">
                <AvatarImage
                  src={project.owner.avatar ?? undefined}
                  alt={project.owner.name}
                />
                <AvatarFallback>
                  {avatarFallbackText(project.owner.name)}
                </AvatarFallback>
              </Avatar>
              <div className="p-2 flex flex-col gap-1">
                <div className="flex gap-2">
                  <h4 className="m-0">{project.owner.name}</h4>
                  <CountryPreview name={project.owner.country} exact />
                </div>
                {project.owner.role && (
                  <span className="text-muted-foreground text-xs">
                    {project.owner.role}
                  </span>
                )}
              </div>
            </div>
          </HoverCardContent>
        </HoverCard>
        requested you to collaborate
      </div>
      <div className="flex gap-2 mt-2">
        <AcceptCollaborationRequestButton
          collaborationRequestId={project.collaboration_request_id}
          projectId={project.id}
        />
        <RejectCollaborationRequestButton
          collaborationRequestId={project.collaboration_request_id}
          projectId={project.id}
        />
      </div>
    </div>
  );
}
