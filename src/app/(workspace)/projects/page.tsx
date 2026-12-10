"use client";

import { useDefaultTheme } from "@/shared/hooks/use-default-theme";
import { EmptyPage } from "@/shared/components/empty-page";
import { useProjects } from "@/features/projects/hooks/use-projects";
import Masonry from "react-masonry-css";
import { ProjectCard } from "@/features/projects/components/project-card";
import type { Project } from "@/features/projects/types";
import { BoxesIcon } from "lucide-react";

const breakpoints = { default: 4, 1280: 3, 1024: 2, 640: 1 };

export default function ProjectsPage() {
  useDefaultTheme();
  const { data: projects, isError } = useProjects();

  if (isError)
    return (
      <div className="w-full h-full flex justify-center items-center">
        <EmptyPage />
      </div>
    );
  if (!projects) return null;

  return (
    <div className="relative z-20 flex flex-col gap-4 pt-6 pb-8 px-4 sm:px-5 md:px-6 lg:px-8">
      <div className="flex gap-3 items-center">
        <BoxesIcon size={20} strokeWidth={1.5} />
        <h2 className="text-xl">Projects</h2>
      </div>
      <Masonry
        breakpointCols={breakpoints}
        className="flex w-auto gap-2"
        columnClassName="flex flex-col gap-2"
      >
        {projects.map((project: Project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </Masonry>
    </div>
  );
}
