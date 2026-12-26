import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import type { Task } from "@/features/tasks/types";
import { taskQueryKeys } from "@/features/tasks/query-keys";

export function useTask(task: Task | null, enabled: boolean) {
  const { projectId } = useParams<{ projectId: string }>();
  const queryClient = useQueryClient();
  const taskId = task?.id ?? "";
  const queryKey = taskQueryKeys.task(projectId, taskId);

  return useQuery({
    queryKey,
    queryFn: () => {
      if (!task) {
        throw new Error("Cannot load a task without a selected task ID.");
      }

      const taskFromList = queryClient
        .getQueryData<Task[]>(taskQueryKeys.projectTasks(projectId))
        ?.find((cachedTask) => cachedTask.id === task.id);

      if (!taskFromList) {
        throw new Error(
          `Task ${task.id} is missing from the project task cache.`,
        );
      }

      return taskFromList;
    },
    enabled: enabled && task !== null,
    initialData: enabled ? (task ?? undefined) : undefined,
    staleTime: Infinity,
    gcTime: 1000 * 60 * 60,
    retry: false,
  });
}
