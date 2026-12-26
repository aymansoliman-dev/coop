import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useParams } from "next/navigation";
import { sendCollaborationRequest } from "../api";
import type { CollaborationRequest } from "../types";

export function useSendCollaborationRequest() {
  const queryClient = useQueryClient();
  const { userId } = useParams();

  return useMutation({
    mutationFn: (projectId: string) =>
      sendCollaborationRequest(projectId, userId as string),
    onSuccess: async (request: CollaborationRequest) => {
      const queryKey = ["collaboration requests I sent/can send to", userId];
      const requests =
        queryClient.getQueryData<CollaborationRequest[]>(queryKey);

      if (requests) {
        queryClient.setQueryData<CollaborationRequest[]>(queryKey, [
          ...requests,
          request,
        ]);
      } else {
        await queryClient.invalidateQueries({ queryKey });
      }

      toast.success("Request sent!");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to send request. Please try again.");
    },
    retry: false,
  });
}
