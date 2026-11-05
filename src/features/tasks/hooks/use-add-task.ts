import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addNewTask } from "@/features/tasks/api";
import { useRef } from "react";
import { toast } from "@/shared/components/ui/toast";
import { useParams } from "next/navigation";
import { type Task } from "@/features/tasks/types";

export function useAddTask() {
  const toastIdRef = useRef<string | null>(null);
  const queryClient = useQueryClient();
  const { projectId } = useParams();

  return useMutation({
    mutationFn: ({
      projectId,
      newTaskData,
    }: {
      projectId: string;
      newTaskData: Omit<Task, "id" | "created_at" | "status">;
    }) => addNewTask(projectId, newTaskData),
    onMutate: () => {
      toastIdRef.current = toast.add({
        type: "loading",
        description: "Adding new task...",
      });
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["projects", projectId, "tasks"],
      });
      if (toastIdRef.current !== null) {
        toast.update(toastIdRef.current, {
          type: "success",
          description: "Task added!",
        });
      }
    },
    onError: (error: Error) => {
      if (toastIdRef.current !== null) {
        toast.update(toastIdRef.current, {
          type: "error",
          description: error.message || "Failed to add task. Please try again.",
        });
      }
    },
    retry: false,
  });
}
