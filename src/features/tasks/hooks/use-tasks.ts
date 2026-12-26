import { useQuery } from "@tanstack/react-query";
import { fetchTasks } from "@/features/tasks/api";
import { useParams } from "next/navigation";
import { taskQueryKeys } from "@/features/tasks/query-keys";

export function useTasks() {
  const { projectId } = useParams<{ projectId: string }>();

  return useQuery({
    queryKey: taskQueryKeys.projectTasks(projectId),
    queryFn: () => fetchTasks(projectId),
    staleTime: Infinity,
    gcTime: 1000 * 60 * 60,
    retry: false,
  });
}
