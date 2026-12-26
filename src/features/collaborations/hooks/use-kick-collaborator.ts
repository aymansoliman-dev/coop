import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useParams } from "next/navigation";
import type { Collaborator } from "@/features/collaborations/types";
import { kickCollaborator } from "../api";

export function useKickCollaborator() {
  const queryClient = useQueryClient();
  const { projectId } = useParams<{ projectId: string }>();

  return useMutation({
    mutationFn: ({
      collaboratorId,
    }: {
      collaboratorId: string;
      collaboratorName: string;
    }) => kickCollaborator(collaboratorId, projectId),
    onSuccess: (_data, { collaboratorId, collaboratorName }) => {
      queryClient.setQueryData<Collaborator[]>(
        ["projects", projectId, "collaborators"],
        (oldCollaborators) =>
          oldCollaborators?.filter(
            (collaborator) => collaborator.id !== collaboratorId,
          ),
      );

      toast.success(`${collaboratorName} was removed from the project.`);
    },
    onError: (error: Error) => {
      toast.error(
        error.message || "Could not remove collaborator. Please try again.",
      );
    },
    retry: false,
  });
}
