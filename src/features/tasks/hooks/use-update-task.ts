import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { updateTask } from "@/features/tasks/api";
import { toast } from "sonner";

export function useUpdateTask() {
  const queryClient = useQueryClient();
  const { projectId } = useParams();

  return useMutation({
    mutationFn: async ({
      taskId,
      changes,
    }: {
      taskId: string;
      changes: Record<string, string | null>;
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
