import { useQuery } from "@tanstack/react-query";
import { fetchReceivedCollaborationRequests } from "@/features/collaborations/api";

export function useReceivedCollaborationRequests() {
  return useQuery({
    queryKey: ["received collaboration requests"],
    queryFn: fetchReceivedCollaborationRequests,
    staleTime: Infinity,
    gcTime: 1000 * 60 * 60,
    retry: false,
  });
}
