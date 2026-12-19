import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { updateTask } from "@/features/tasks/api";
import { toast } from "sonner";
import type { TaskChanges } from "@/features/tasks/types";

export function useUpdateTask() {
  const queryClient = useQueryClient();
  const { projectId } = useParams<{ projectId: string }>();

  return useMutation({
    mutationFn: async ({
      taskId,
      changes,
    }: {
      taskId: string;
      changes: TaskChanges;
    }) => updateTask({ taskId, changes }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["projects", projectId, "tasks"],
      });
      toast.success("Task updated");
    },
    onError: (error) => toast.error(error.message),
  });
}
