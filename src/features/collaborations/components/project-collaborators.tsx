import { useProjectCollaborators } from "@/features/collaborations/hooks/use-collaborators";
import {
  AvatarGroup,
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "@/shared/components/ui/avatar";
import { avatarFallbackText } from "@/shared/lib/utils";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/shared/components/ui/hover-card";
import type { Collaborator } from "@/features/collaborations/types";
import Link from "next/link";
import { RoleIcon } from "@/assets/icons/role-icon";
import { CountryPreview } from "@/shared/components/ui/country-flag";
import { Skeleton } from "@/shared/components/ui/skeleton";

function CollaboratorHoverCard({
  collaborator,
}: {
  collaborator: Collaborator;
}) {
  return (
    <HoverCard>
      <HoverCardTrigger
        render={
          <Link
            href={`/profile/${collaborator.id}`}
            aria-label={`View ${collaborator.name}'s profile`}
          />
        }
      >
        <Avatar className="cursor-pointer grayscale rounded-md overflow-hidden">
          <AvatarImage src={collaborator.avatar} alt={collaborator.name} />
          <AvatarFallback>
            {avatarFallbackText(collaborator.name)}
          </AvatarFallback>
        </Avatar>
      </HoverCardTrigger>
      <HoverCardContent side="top" className="p-0 flex">
        <Avatar className="w-16 h-16">
          <AvatarImage src={collaborator.avatar} alt={collaborator.name} />
          <AvatarFallback>
            {avatarFallbackText(collaborator.name)}
          </AvatarFallback>
        </Avatar>
        <div className="p-2 flex flex-col gap-1">
          <div className="flex gap-2 items-center">
            <h4 className="m-0">{collaborator.name}</h4>
            <CountryPreview name={collaborator.country} exact />
            <RoleIcon role={collaborator.project_role} size={16} />
          </div>
          <span className="text-muted-foreground text-sm">
            {collaborator.user_role}
          </span>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}

export function ProjectCollaborators() {
  const { data: collaborators = [], isPending } = useProjectCollaborators();

  if (isPending) {
    return (
      <div
        role="status"
        aria-label="Loading collaborators"
        className="ml-auto flex items-center gap-2"
      >
        <span className="sr-only">Loading collaborators…</span>
        <Skeleton className="size-8 rounded-md" />
        <div aria-hidden="true" className="flex items-center gap-4">
          <Skeleton className="size-8 rounded-md" />
          <Skeleton className="size-8 rounded-md" />
        </div>
      </div>
    );
  }

  const owner = collaborators.find(
    (collaborator: Collaborator) => collaborator.project_role === "owner",
  );
  const members = collaborators.filter(
    (collaborator: Collaborator) => collaborator.project_role !== "owner",
  );

  if (!owner && members.length === 0) return null;

  return (
    <div className="ml-auto flex items-center gap-2">
      {owner && (
        <div className="flex items-center gap-2">
          <CollaboratorHoverCard collaborator={owner} />
        </div>
      )}
      {members.length > 0 && (
        <AvatarGroup className="flex items-center gap-4">
          {members.map((collaborator: Collaborator) => (
            <CollaboratorHoverCard
              key={collaborator.id}
              collaborator={collaborator}
            />
          ))}
        </AvatarGroup>
      )}
    </div>
  );
}
