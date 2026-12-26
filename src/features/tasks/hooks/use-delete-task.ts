import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTask } from "@/features/tasks/api";
import { useRef } from "react";
import { toast } from "sonner";
import { useParams } from "next/navigation";
import type { Task } from "@/features/tasks/types";
import { taskQueryKeys } from "@/features/tasks/query-keys";

export function useDeleteTask() {
  const toastIdRef = useRef<string | number | null>(null);
  const queryClient = useQueryClient();
  const { projectId } = useParams<{ projectId: string }>();

  return useMutation({
    mutationFn: (taskId: string) => deleteTask(taskId),
    onMutate: () => {
      toastIdRef.current = toast.loading("Deleting task...");
    },
    onSuccess: async (_data, taskId) => {
      const listQueryKey = taskQueryKeys.projectTasks(projectId);
      const tasks = queryClient.getQueryData<Task[]>(listQueryKey);

      if (tasks) {
        queryClient.setQueryData<Task[]>(
          listQueryKey,
          tasks.filter((task) => task.id !== taskId),
        );
      } else {
        await queryClient.invalidateQueries({ queryKey: listQueryKey });
      }

      queryClient.removeQueries({
        queryKey: taskQueryKeys.task(projectId, taskId),
        exact: true,
      });

      if (toastIdRef.current !== null) {
        toast.success("Task deleted!", { id: toastIdRef.current });
      }
    },
    onError: (error: Error) => {
      if (toastIdRef.current !== null) {
        toast.error(
          error.message || "Failed to delete task. Please try again.",
          { id: toastIdRef.current },
        );
      }
    },
    retry: false,
  });
}
