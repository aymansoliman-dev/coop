import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProject } from "@/features/projects/api";
import { toast } from "sonner";
import type { ProjectUpdate } from "@/features/projects/types";
import { useParams } from "next/navigation";
import type { Project } from "@/features/projects/types";

export function useUpdateProject() {
  const { projectId } = useParams<{ projectId: string }>();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ updates }: { updates: ProjectUpdate }) =>
      updateProject(projectId, updates),
    onSuccess: (data) => {
      const updatedProject: Project | undefined = data?.project;

      if (updatedProject) {
        queryClient.setQueryData<Project>(["projects", projectId], (old) =>
          old ? { ...old, ...updatedProject } : updatedProject,
        );
        queryClient.setQueryData<Project[]>(["projects"], (projects) =>
          projects?.map((project) =>
            project.id === projectId
              ? { ...project, ...updatedProject }
              : project,
          ),
        );
      } else {
        // Response had no project: fall back to marking stale
        queryClient.invalidateQueries({
          queryKey: ["projects", projectId],
          exact: true,
        });
        queryClient.invalidateQueries({ queryKey: ["projects"], exact: true });
      }

      toast.success("Project updated!");
    },
    onError: (error: Error) => {
      toast.error(
        error.message || "Failed to update project. Please try again.",
      );
    },
    retry: false,
  });
}
