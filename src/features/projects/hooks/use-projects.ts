import { useQuery } from "@tanstack/react-query";
import { fetchProjects } from "@/features/projects/api";

export function useProjects() {
  return useQuery({
    queryKey: ["projects"], // Must match the list query key exactly
    queryFn: () => fetchProjects(), // Keeps fallback capability if page is refreshed directly
    staleTime: Infinity,
    gcTime: 1000 * 60 * 60,
    retry: false,
  });
}
