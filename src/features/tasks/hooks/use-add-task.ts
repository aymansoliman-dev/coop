import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addNewTask } from "@/features/tasks/api";
import { useRef } from "react";
import { toast } from "sonner";
import { type NewTask, type Task } from "@/features/tasks/types";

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
    onSuccess: (createdTask: Task, { projectId }) => {
      queryClient.setQueryData<Task[]>(
        ["projects", projectId, "tasks"],
        (oldTasks) => (oldTasks ? [...oldTasks, createdTask] : [createdTask]),
      );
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
