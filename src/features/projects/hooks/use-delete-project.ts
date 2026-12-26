import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteProject } from "@/features/projects/api";
import { usePathname, useRouter } from "next/navigation";
import { useRef } from "react";
import { toast } from "sonner";
import type { Project } from "@/features/projects/types";

export function useDeleteProject() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const toastIdRef = useRef<string | number | null>(null);
  const pathname = usePathname();

  return useMutation({
    mutationFn: (projectId: string) => deleteProject(projectId),
    onMutate: () => {
      toastIdRef.current = toast.loading("Deleting project...");
    },
    onSuccess: (_data, projectId) => {
      // Leave the page first so no active observer sits on the queries we remove
      if (pathname.startsWith(`/project/${projectId}`)) {
        router.replace("/projects"); // your projects list route
      }

      queryClient.setQueryData<Project[]>(["projects"], (projects) =>
        projects?.filter((project) => project.id !== projectId),
      );
      queryClient.removeQueries({ queryKey: ["projects", projectId] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });

      if (toastIdRef.current !== null) {
        toast.success("Project deleted!", { id: toastIdRef.current });
      }
    },
    onError: (error: Error) => {
      if (toastIdRef.current !== null) {
        toast.error(
          error.message || "Failed to delete project. Please try again.",
          { id: toastIdRef.current },
        );
      }
    },
    retry: false,
  });
}
