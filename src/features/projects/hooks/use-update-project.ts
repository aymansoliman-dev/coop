import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProject } from "@/features/projects/api";
import { toast } from "sonner";
import type { Project, ProjectUpdate } from "@/features/projects/types";
import { useParams } from "next/navigation";

export function useUpdateProject() {
  const { projectId } = useParams();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ updates }: { updates: ProjectUpdate }) =>
      updateProject(projectId as string, updates),
    onSuccess: (data) => {
      const updatedProject = data?.project;

      if (updatedProject) {
        queryClient.setQueryData(["projects", projectId], updatedProject);
        queryClient.setQueryData<Project[]>(["projects"], (projects = []) => {
          return projects.map((project) =>
            project.id === projectId
              ? { ...project, ...updatedProject }
              : project,
          );
        });
      }

      queryClient.invalidateQueries({ queryKey: ["projects"] });
      toast.success("Project Updated!");
    },
    onError: (error: Error) => {
      toast.error(
        error.message || "Failed to update project. Please try again.",
      );
    },
    retry: false,
  });
}
