import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProjectStack } from "@/features/stack/api";
import { toast } from "@/shared/components/ui/toast";
import type { StackItem } from "@/features/stack/types";
import { useParams } from "next/navigation";

export function useUpdateProjectStack() {
  const { projectId } = useParams();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ updates }: { updates: StackItem[] }) =>
      updateProjectStack(projectId as string, updates),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["projects", projectId, "stack"],
      });
      toast.add({
        type: "success",
        description: "Project stack updated!",
      });
    },
    onError: (error: Error) => {
      toast.add({
        type: "error",
        description:
          error.message || "Failed to update project stack. Please try again.",
      });
    },
    retry: false,
  });
}
