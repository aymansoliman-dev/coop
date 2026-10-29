import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login } from "@/features/auth/api";
import { toast } from "@/shared/components/ui/toast";
import { useRef } from "react";

export function useLogin() {
  const queryClient = useQueryClient();
  const toastIdRef = useRef<string | null>(null);

  return useMutation({
    mutationFn: login,
    onMutate: () => {
      toastIdRef.current = toast.add({
        type: "loading",
        description: "Logging in...",
      });
    },
    onError: (error: Error) => {
      if (toastIdRef.current !== null) {
        toast.update(toastIdRef.current, {
          type: "error",
          description: error.message || "Failed to log in. Please try again.",
        });
      }
    },
    onSuccess: (data) => {
      if (data) {
        queryClient.setQueryData(["me"], data);
      } else {
        queryClient.invalidateQueries({ queryKey: ["me"] });
      }

      toast.update(toastIdRef.current!, {
        type: "success",
        description: "Logged in",
      });
    },
  });
}
