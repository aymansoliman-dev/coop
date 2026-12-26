import { useMutation, useQueryClient } from "@tanstack/react-query";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import { rejectCollaborationRequest } from "../api";
import type { CollaborationRequest } from "@/features/collaborations/types";

export function useRejectCollaborationRequest() {
  const queryClient = useQueryClient();
  const pathname = usePathname();
  const router = useRouter();

  return useMutation({
    mutationFn: ({ requestId }: { requestId: string; projectId: string }) =>
      rejectCollaborationRequest(requestId),
    onSuccess: async (_data, { requestId, projectId }) => {
      queryClient.setQueryData<CollaborationRequest[]>(
        ["received collaboration requests"],
        (oldData) => {
          if (!oldData) return oldData;
          return oldData.filter((request) => request.id !== requestId);
        },
      );

      const projectQueryKey = ["projects", projectId];
      const project = queryClient.getQueryData<{
        is_pending_invite?: boolean;
        private?: boolean;
      }>(projectQueryKey);
      const isPrivateProject =
        project?.private === true ||
        (project?.is_pending_invite && project.private !== false);

      if (isPrivateProject) {
        queryClient.removeQueries({ queryKey: projectQueryKey });
        if (pathname === `/project/${projectId}`) {
          router.replace("/collaboration-requests");
        }
      } else {
        await queryClient.invalidateQueries({ queryKey: projectQueryKey });
      }

      toast.success("Request rejected!");
    },
    onError: (error: Error) => {
      toast.error(
        error.message || "Failed to reject request. Please try again.",
      );
    },
    retry: false,
  });
}
