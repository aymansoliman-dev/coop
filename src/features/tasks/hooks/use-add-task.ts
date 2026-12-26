import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addNewTask } from "@/features/tasks/api";
import { useRef } from "react";
import { toast } from "sonner";
import { type NewTask, type Task } from "@/features/tasks/types";
import { taskQueryKeys } from "@/features/tasks/query-keys";

export function useAddTask() {
  const toastIdRef = useRef<string | number | null>(null);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      projectId,
      newTaskData,
    }: {
      projectId: string;
      newTaskData: NewTask;
    }) => addNewTask(projectId, newTaskData),
    onMutate: () => {
      toastIdRef.current = toast.loading("Adding new task...");
    },
    onSuccess: async (task: Task, { projectId }) => {
      const listQueryKey = taskQueryKeys.projectTasks(projectId);
      const tasks = queryClient.getQueryData<Task[]>(listQueryKey);

      queryClient.setQueryData(taskQueryKeys.task(projectId, task.id), task);
      if (tasks) {
        queryClient.setQueryData<Task[]>(
          listQueryKey,
          tasks.some((cachedTask) => cachedTask.id === task.id)
            ? tasks
            : [...tasks, task],
        );
      } else {
        await queryClient.invalidateQueries({ queryKey: listQueryKey });
      }

      if (toastIdRef.current !== null) {
        toast.success("Task added!", { id: toastIdRef.current });
      }
    },
    onError: (error: Error) => {
      if (toastIdRef.current !== null) {
        toast.error(error.message || "Failed to add task. Please try again.", {
          id: toastIdRef.current,
        });
      }
    },
    retry: false,
  });
}
