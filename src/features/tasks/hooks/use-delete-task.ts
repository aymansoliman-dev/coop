import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTask } from "@/features/tasks/api";
import { useRef } from "react";
import { toast } from "sonner";
import { useParams } from "next/navigation";

export function useDeleteTask() {
  const toastIdRef = useRef<string | number | null>(null);
  const queryClient = useQueryClient();
  const { projectId } = useParams();

  return useMutation({
    mutationFn: (taskId: string) => deleteTask(taskId),
    onMutate: () => {
      toastIdRef.current = toast.loading("Deleting task...");
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["projects", projectId, "tasks"],
      });

      if (toastIdRef.current !== null) {
        toast.success("Task Deleted!", { id: toastIdRef.current });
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
