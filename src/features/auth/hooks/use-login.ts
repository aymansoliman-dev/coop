import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login } from "@/features/auth/api";
import { toast } from "sonner";

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: login,
    onError: (error: Error) => {
      toast.error(error.message);
    },
    onSuccess: (data) => {
      if (data) {
        queryClient.setQueryData(["me"], data);
      } else {
        queryClient.invalidateQueries({ queryKey: ["me"] });
      }

      toast.success("Logged in");
    },
  });
}
