import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useParams } from "next/navigation";
import { cancelCollaborationRequest } from "../api";
import type { CollaborationRequest } from "@/features/collaborations/types";

export function useCancelCollaborationRequest() {
  const queryClient = useQueryClient();
  const { userId } = useParams();

  return useMutation({
    mutationFn: (requestId: string) => cancelCollaborationRequest(requestId),
    onSuccess: async (_data, canceledRequestId) => {
      queryClient.setQueryData<CollaborationRequest[]>(
        ["collaboration requests I sent/can send to", userId],
        (oldData) => {
          if (!oldData) return oldData;
          return oldData.filter((request) => request.id !== canceledRequestId);
        },
      );
      toast.success("Request canceled!");
    },
    onError: (error: Error) => {
      toast.error(
        error.message || "Failed to cancel request. Please try again.",
      );
    },
    retry: false,
  });
}
