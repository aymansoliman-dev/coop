import { useQuery } from "@tanstack/react-query";
import { fetchProjectsList } from "@/features/projects/api";

export function useProjectsList() {
  return useQuery({
    queryKey: ["projects-list"],
    queryFn: fetchProjectsList, // Your API fetch logic
    staleTime: Infinity, // Treat data as fresh permanently during the session
    gcTime: 1000 * 60 * 60, // Cache in memory for 1 hour
    retry: false, // Don't spam the login endpoint if unauthenticated
  });
}
