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
import { Skeleton } from "@/shared/components/ui/skeleton";
import { DataEmptyState } from "@/shared/components/data-empty-state";

export default function CollaboratorsSettings() {
  const { data: collaborators = [], isPending } = useProjectCollaborators();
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

      {isPending ? (
        <ul
          role="status"
          aria-label="Loading collaborators"
          className="divide-y"
        >
          <li className="sr-only">Loading collaborators…</li>
          {[0, 1, 2].map((index) => (
            <li
              key={index}
              aria-hidden="true"
              className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
            >
              <div className="flex min-w-0 items-center gap-3">
                <Skeleton className="size-10 shrink-0 rounded-lg" />
                <div className="flex min-w-0 flex-col gap-1">
                  <Skeleton className="h-4 w-28 rounded-sm" />
                  <Skeleton className="h-3.5 w-20 rounded-sm" />
                </div>
              </div>
              <Skeleton className="size-8 shrink-0 rounded-md" />
            </li>
          ))}
        </ul>
      ) : projectCollaborators.length > 0 ? (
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
        <DataEmptyState
          icon={UsersRoundIcon}
          title="No collaborators yet"
          description="People you invite to this project will appear here."
          className="min-h-56 bg-background"
        />
      )}
    </section>
  );
}
