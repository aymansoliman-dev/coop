import { useQueryClient, useMutation } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { updateTask } from "@/features/tasks/api";
import { toast } from "sonner";
import type { Task, TaskChanges } from "@/features/tasks/types";

export function useUpdateTask() {
  const queryClient = useQueryClient();
  const { projectId } = useParams<{ projectId: string }>();

  return useMutation({
    mutationFn: ({
      taskId,
      changes,
    }: {
      taskId: string;
      changes: TaskChanges;
    }) => updateTask({ taskId, changes }),
    onSuccess: (updatedTask: Task, { taskId }) => {
      queryClient.setQueryData<Task[]>(
        ["projects", projectId, "tasks"],
        (oldTasks) =>
          oldTasks?.map((task) => (task.id === taskId ? updatedTask : task)),
      );
      toast.success("Task updated");
    },
    onError: (error) => toast.error(error.message),
  });
}
