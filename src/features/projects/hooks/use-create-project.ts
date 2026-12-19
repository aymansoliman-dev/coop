import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createNewProject } from "@/features/projects/api";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useRef } from "react";
import type { Project } from "@/features/projects/types";

export function useCreateProject() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const toastIdRef = useRef<string | number | null>(null);

  return useMutation({
    mutationFn: (newProject: {
      name: string;
      privacy: string;
      logo: File | null;
      statement: string | null;
    }) => createNewProject(newProject),
    onMutate: () => {
      toastIdRef.current = toast.loading("Creating project...");
    },
    onSuccess: (newProject: Project) => {
      queryClient.setQueryData(["projects", newProject.id], newProject);
      queryClient.setQueryData<Project[]>(["projects"], (projects = []) => {
        return [newProject, ...projects];
      });
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      if (toastIdRef.current !== null) {
        toast.success("Project created!", { id: toastIdRef.current });
      }
      router.push("/project/" + newProject.id);
    },
    onError: (error: Error) => {
      if (toastIdRef.current !== null) {
        toast.error(
          error.message || "Failed to create project. Please try again.",
          { id: toastIdRef.current },
        );
      }
    },
    retry: false,
  });
}
