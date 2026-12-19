import { useMutation, useQueryClient } from "@tanstack/react-query";
import { completeOnboarding } from "@/features/auth/api";
import { useRef } from "react";
import { toast } from "sonner";

export function useOnboard() {
  const queryClient = useQueryClient();
  const toastIdRef = useRef<string | number | null>(null);

  return useMutation({
    mutationFn: completeOnboarding,
    onMutate: () => {
      toastIdRef.current = toast.loading("Onboarding...");
    },
    onSuccess: (user) => {
      queryClient.setQueryData(["me"], user);
      queryClient.invalidateQueries({ queryKey: ["roles"] });
      toast.success("You are ready", { id: toastIdRef.current ?? undefined });
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to complete onboarding", {
        id: toastIdRef.current ?? undefined,
      });
    },
  });
}
