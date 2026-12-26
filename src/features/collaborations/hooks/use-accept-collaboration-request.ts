import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { acceptCollaborationRequest } from "../api";
import type { CollaborationRequest } from "@/features/collaborations/types";
import type { Project } from "@/features/projects/types";

export function useAcceptCollaborationRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ requestId }: { requestId: string; projectId: string }) =>
      acceptCollaborationRequest(requestId),
    onSuccess: (_data, { requestId, projectId }) => {
      queryClient.setQueryData<CollaborationRequest[]>(
        ["received collaboration requests"],
        (oldData) => {
          if (!oldData) return oldData;
          return oldData.filter((request) => request.id !== requestId);
        },
      );
      queryClient.setQueryData<Project>(["projects", projectId], (project) =>
        project
          ? {
              ...project,
              is_owner: false,
              is_collaborator: true,
              is_pending_invite: false,
              collaboration_request_id: null,
            }
          : project,
      );
      toast.success("Request accepted!");
    },
    onError: (error: Error) => {
      toast.error(
        error.message || "Failed to accept request. Please try again.",
      );
    },
    retry: false,
  });
}
