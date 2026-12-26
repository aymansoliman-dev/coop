import { useQuery } from "@tanstack/react-query";
import { fetchProject } from "@/features/projects/api";
import { useParams } from "next/navigation";

export function useProject(refetchOnMount: boolean | "always" = false) {
  const { projectId } = useParams();

  return useQuery({
    queryKey: ["projects", projectId], // Must match the list query key exactly
    queryFn: () => fetchProject(projectId as string), // Keeps fallback capability if page is refreshed directly
    staleTime: Infinity,
    refetchOnMount,
    enabled: !!projectId, // don't fetch without an id
    gcTime: 1000 * 60 * 60,
    retry: false,
  });
}
