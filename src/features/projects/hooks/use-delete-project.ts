import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteProject } from "@/features/projects/api";
import { useParams, usePathname, useRouter } from "next/navigation";
import { toast } from "@/shared/components/ui/toast";
import { useRef } from "react";
import type { Project } from "@/features/projects/types";

export function useDeleteProject() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const toastIdRef = useRef<string | null>(null);
  const pathname = usePathname();
  const { projectId } = useParams();

  return useMutation({
    mutationFn: () => deleteProject(projectId as string),
    onMutate: () => {
      toastIdRef.current = toast.add({
        type: "loading",
        description: "Deleting project...",
      });
    },
    onSuccess: () => {
      queryClient.setQueryData<Project[]>(
        ["projects-list"],
        (projects = []) => {
          return projects.filter((project) => project.id !== projectId);
        },
      );
      queryClient.removeQueries({ queryKey: ["projects", projectId] });
      queryClient.invalidateQueries({ queryKey: ["projects-list"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });

      if (toastIdRef.current !== null) {
        toast.update(toastIdRef.current, {
          type: "success",
          description: "Project Deleted!",
        });
      }
      if (pathname === `/project/${projectId}`) router.back();
    },
    onError: (error: Error) => {
      if (toastIdRef.current !== null) {
        toast.update(toastIdRef.current, {
          type: "error",
          description:
            error.message || "Failed to delete project. Please try again.",
        });
      }
    },
    retry: false,
  });
}
