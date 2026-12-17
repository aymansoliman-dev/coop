import type { Collaborator } from "@/features/collaborations/types";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/shared/components/ui/avatar";
import { avatarFallbackText } from "@/shared/lib/utils";

export function CollaboratorAvatar({
  collaborator,
  className,
}: {
  collaborator: Collaborator;
  className?: string;
}) {
  return (
    <Avatar className={className}>
      {collaborator.avatar ? (
        <AvatarImage src={collaborator.avatar} alt={collaborator.name} />
      ) : (
        <AvatarFallback className="text-xs">
          {avatarFallbackText(collaborator.name)}
        </AvatarFallback>
      )}
    </Avatar>
  );
}
