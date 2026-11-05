import { useMutation, useQueryClient } from "@tanstack/react-query";
import { completeOnboarding } from "@/features/auth/api";
import { useRef } from "react";
import { toast } from "@/shared/components/ui/toast";

export function useOnboard() {
  const queryClient = useQueryClient();
  const toastIdRef = useRef<string | null>(null);

  return useMutation({
    mutationFn: completeOnboarding,
    onMutate: () => {
      toastIdRef.current = toast.add({
        type: "loading",
        description: "Onboarding...",
      });
    },
    onSuccess: (user) => {
      queryClient.setQueryData(["me"], user);
      queryClient.invalidateQueries({ queryKey: ["roles"] });
      toast.update(toastIdRef.current!, {
        type: "success",
        description: "You are ready",
      });
    },
    onError: (error: Error) => {
      toast.update(toastIdRef.current!, {
        type: "error",
        description: error.message || "Failed to complete onboarding",
      });
    },
  });
}
