import { useProjectCollaborators } from "@/features/collaborations/hooks/use-collaborators";
import type { Collaborator } from "@/features/collaborations/types";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/shared/components/ui/avatar";
import { avatarFallbackText } from "@/shared/lib/utils";
import { UsersRoundIcon } from "lucide-react";
import { KickCollaboratorDialog } from "./ui/kick-collaborator-dialog";
import { useProject } from "@/features/projects/hooks/use-project";

export default function CollaboratorsSettings() {
  const { data: collaborators = [] } = useProjectCollaborators();
  const { data: project } = useProject();
  const projectCollaborators = collaborators.filter(
    (collaborator: Collaborator) => collaborator.project_role !== "owner",
  );

  return (
    <section
      className="rounded-2xl border bg-card p-5 sm:p-6"
      aria-labelledby="collaborators-settings-heading"
    >
      <div className="mb-5 border-b pb-5">
        <h4
          id="collaborators-settings-heading"
          className="text-lg font-semibold tracking-tight"
        >
          Collaborators
        </h4>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          People who currently have access to this project.
        </p>
      </div>

      {projectCollaborators.length > 0 ? (
        <ul className="divide-y">
          {projectCollaborators.map((collaborator: Collaborator) => (
            <li
              key={collaborator.id}
              className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
            >
              <div className="flex min-w-0 items-center gap-3">
                <Avatar className="size-10 shrink-0 rounded-lg overflow-hidden">
                  <AvatarImage
                    src={collaborator.avatar}
                    alt={collaborator.name}
                  />
                  <AvatarFallback>
                    {avatarFallbackText(collaborator.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">
                    {collaborator.name}
                  </p>
                  <p className="truncate text-xs! text-muted-foreground">
                    {collaborator.user_role}
                  </p>
                </div>
              </div>
              {project?.is_owner && (
                <KickCollaboratorDialog collaborator={collaborator} />
              )}
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-md border border-dashed bg-background px-5 py-8 text-center">
          <span className="flex size-10 items-center justify-center rounded-full border bg-muted/50 text-muted-foreground">
            <UsersRoundIcon aria-hidden="true" className="size-5" />
          </span>
          <p className="mt-3 text-sm font-medium">No collaborators yet</p>
          <p className="mt-1 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Project collaborators will appear here when they are added.
          </p>
        </div>
      )}
    </section>
  );
}
