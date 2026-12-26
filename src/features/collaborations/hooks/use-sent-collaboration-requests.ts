import { useQuery } from "@tanstack/react-query";
import { fetchSentCollaborationRequests } from "@/features/collaborations/api";
import { useParams } from "next/navigation";

export function useSentCollaborationRequests() {
  const { userId } = useParams();

  return useQuery({
    queryKey: ["collaboration requests I sent/can send to", userId], // Must match the list query key exactly
    queryFn: () => fetchSentCollaborationRequests(userId as string), // Keeps fallback capability if page is refreshed directly
    staleTime: Infinity,
    gcTime: 1000 * 60 * 60,
    retry: false,
    enabled: !!userId,
  });
}
