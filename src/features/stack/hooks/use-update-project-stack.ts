import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProjectStack } from "@/features/stack/api";
import { toast } from "sonner";
import type { StackItem } from "@/features/stack/types";
import { useParams } from "next/navigation";

export function useUpdateProjectStack() {
  const { projectId } = useParams<{ projectId: string }>();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ updates }: { updates: StackItem[] }) =>
      updateProjectStack(projectId, updates),

    onSuccess: (data, { updates }) => {
      // Prefer the server's version if it returns the saved stack
      const newStack: StackItem[] = Array.isArray(data) ? data : updates;

      queryClient.setQueryData<StackItem[]>(
        ["projects", projectId, "stack"],
        newStack,
      );
      toast.success("Project stack updated!");
    },
    onError: (error: Error) => {
      toast.error(
        error.message || "Failed to update project stack. Please try again.",
      );
    },
    retry: false,
  });
}
