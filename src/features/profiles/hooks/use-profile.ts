import { useQuery } from "@tanstack/react-query";
import { getProfile } from "@/features/profiles/api";
import { useParams } from "next/navigation";

export function useProfile() {
  const { userId } = useParams();

  return useQuery({
    queryKey: ["profile", userId],
    queryFn: () => getProfile(userId as string),
    enabled: !!userId, // don't fetch without an id
    staleTime: Infinity,
    gcTime: 1000 * 60 * 60,
    retry: false,
  });
}
