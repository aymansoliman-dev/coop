import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTask } from "@/features/tasks/api";
import { useRef } from "react";
import { toast } from "sonner";
import { useParams } from "next/navigation";
import type { Task } from "@/features/tasks/types";

export function useDeleteTask() {
  const toastIdRef = useRef<string | number | null>(null);
  const queryClient = useQueryClient();
  const { projectId } = useParams<{ projectId: string }>();

  return useMutation({
    mutationFn: (taskId: string) => deleteTask(taskId),
    onMutate: () => {
      toastIdRef.current = toast.loading("Deleting task...");
    },
    onSuccess: (_data, taskId) => {
      queryClient.setQueryData<Task[]>(
        ["projects", projectId, "tasks"],
        (oldTasks) => oldTasks?.filter((task) => task.id !== taskId),
      );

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
