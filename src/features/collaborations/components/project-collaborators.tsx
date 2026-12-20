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
import { Collaborator } from "@/features/collaborations/types";
import Link from "next/link";
import { RoleIcon } from "@/assets/icons/role-icon";
import { CountryPreview } from "@/shared/components/ui/country-flag";

export function ProjectCollaborators() {
  const { data: collaborators = [] } = useProjectCollaborators();

  if (!collaborators || collaborators.length === 0) return null;

  return (
    <div className="ml-auto">
      <AvatarGroup className="flex gap-4 items-center">
        {collaborators.map((collaborator: Collaborator) => (
          <HoverCard key={collaborator.id}>
            <HoverCardTrigger
              render={<Link href={`/profile/${collaborator.id}`} />}
            >
              <Avatar
                key={collaborator.id}
                className="cursor-pointer grayscale rounded-md overflow-hidden"
              >
                <AvatarImage
                  src={collaborator.avatar}
                  alt={collaborator.name}
                />
                <AvatarFallback>
                  {avatarFallbackText(collaborator.name)}
                </AvatarFallback>
              </Avatar>
            </HoverCardTrigger>
            <HoverCardContent side="top" className="p-0 flex">
              <Avatar key={collaborator.id} className="w-16 h-16">
                <AvatarImage
                  src={collaborator.avatar}
                  alt={collaborator.name}
                />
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
        ))}
      </AvatarGroup>
    </div>
  );
}
