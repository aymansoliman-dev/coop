import { useQuery } from "@tanstack/react-query";
import { getNotifications } from "@/features/notifications/api";
import { useMe } from "@/features/auth/hooks/use-me";

export function useNotifications() {
  const { data: me } = useMe();

  return useQuery({
    queryKey: [me?.id, "notifications"],
    queryFn: getNotifications,
    retry: false,
  });
}
