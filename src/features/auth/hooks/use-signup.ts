import { useMutation, useQueryClient } from "@tanstack/react-query";
import { signup } from "@/features/auth/api";
import { toast } from "@/shared/components/ui/toast";
import { useRef } from "react";

export function useSignup() {
  const queryClient = useQueryClient();
  const toastIdRef = useRef<string | null>(null);

  return useMutation({
    mutationFn: signup,
    onMutate: () => {
      toastIdRef.current = toast.add({
        type: "loading",
        description: "Creating your account...",
      });
    },
    onError: (error: Error) => {
      if (toastIdRef.current !== null) {
        toast.update(toastIdRef.current, {
          type: "error",
          description:
            error.message || "Failed to create your account. Please try again.",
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
        description: "Great to have you here",
      });
    },
  });
}
