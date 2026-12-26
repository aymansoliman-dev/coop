import { useQueryClient, useMutation } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { updateTask } from "@/features/tasks/api";
import { toast } from "sonner";
import type { Task, TaskChanges } from "@/features/tasks/types";
import { taskQueryKeys } from "@/features/tasks/query-keys";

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
    onSuccess: async (_data, { taskId, changes }) => {
      const listQueryKey = taskQueryKeys.projectTasks(projectId);
      const detailQueryKey = taskQueryKeys.task(projectId, taskId);
      const tasks = queryClient.getQueryData<Task[]>(listQueryKey);
      const currentTask =
        queryClient.getQueryData<Task>(detailQueryKey) ??
        tasks?.find((task) => task.id === taskId);

      if (!currentTask) {
        await queryClient.invalidateQueries({ queryKey: listQueryKey });
      } else {
        const normalizedChanges =
          changes.stack === undefined
            ? changes
            : {
                ...changes,
                stack: [
                  ...new Set(
                    changes.stack.map((item) => item.trim()).filter(Boolean),
                  ),
                ],
              };
        const updatedTask = { ...currentTask, ...normalizedChanges };

        queryClient.setQueryData<Task>(detailQueryKey, updatedTask);
        if (tasks?.some((task) => task.id === taskId)) {
          queryClient.setQueryData<Task[]>(
            listQueryKey,
            tasks.map((task) => (task.id === taskId ? updatedTask : task)),
          );
        } else {
          await queryClient.invalidateQueries({ queryKey: listQueryKey });
        }
      }

      toast.success("Task updated");
    },
    onError: (error) => toast.error(error.message),
  });
}
