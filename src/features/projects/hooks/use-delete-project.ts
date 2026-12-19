import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteProject } from "@/features/projects/api";
import { useParams, usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import { useRef } from "react";
import type { Project } from "@/features/projects/types";

export function useDeleteProject() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const toastIdRef = useRef<string | number | null>(null);
  const pathname = usePathname();
  const { projectId } = useParams();

  return useMutation({
    mutationFn: () => deleteProject(projectId as string),
    onMutate: () => {
      toastIdRef.current = toast.loading("Deleting project...");
    },
    onSuccess: () => {
      queryClient.setQueryData<Project[]>(["projects"], (projects = []) => {
        return projects.filter((project) => project.id !== projectId);
      });
      queryClient.removeQueries({ queryKey: ["projects", projectId] });
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });

      if (toastIdRef.current !== null) {
        toast.success("Project Deleted!", { id: toastIdRef.current });
      }
      if (pathname === `/project/${projectId}`) router.back();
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
