import { useMutation, useQueryClient } from "@tanstack/react-query";
import { signup } from "@/features/auth/api";
import { toast } from "sonner";
import { useRef } from "react";

export function useSignup() {
  const queryClient = useQueryClient();
  const toastIdRef = useRef<string | number | null>(null);

  return useMutation({
    mutationFn: signup,
    onMutate: () => {
      toastIdRef.current = toast.loading("Creating your account...");
    },
    onError: (error: Error) => {
      if (toastIdRef.current !== null) {
        toast.error(
          error.message || "Failed to create your account. Please try again.",
          { id: toastIdRef.current },
        );
      }
    },
    onSuccess: (data) => {
      if (data) {
        queryClient.setQueryData(["me"], data);
      } else {
        queryClient.invalidateQueries({ queryKey: ["me"] });
      }

      toast.success("Great to have you here", {
        id: toastIdRef.current ?? undefined,
      });
    },
  });
}
