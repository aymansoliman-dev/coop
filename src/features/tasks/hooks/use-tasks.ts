import { useQuery } from "@tanstack/react-query";
import { fetchTasks } from "@/features/tasks/api";
import { useParams } from "next/navigation";

export function useTasks() {
  const { projectId } = useParams<{ projectId: string }>();

  return useQuery({
    queryKey: ["projects", projectId, "tasks"], // Must match the list query key exactly
    queryFn: () => fetchTasks(projectId),
    staleTime: Infinity,
    gcTime: 1000 * 60 * 60,
    retry: false,
  });
}
