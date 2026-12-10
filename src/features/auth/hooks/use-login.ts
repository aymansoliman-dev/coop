import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login } from "@/features/auth/api";
import { toast } from "@/shared/components/ui/toast";

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: login,
    onError: (error: Error) => {
      toast.add({
        type: "error",
        description: error.message,
      });
    },
    onSuccess: (data) => {
      if (data) {
        queryClient.setQueryData(["me"], data);
      } else {
        queryClient.invalidateQueries({ queryKey: ["me"] });
      }

      toast.add({
        type: "success",
        description: "Logged in",
      });
    },
  });
}
