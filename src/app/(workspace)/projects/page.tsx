"use client";

import { EmptyPage } from "@/shared/components/empty-page";
import { useProjects } from "@/features/projects/hooks/use-projects";
import Masonry from "react-masonry-css";
import { ProjectCard } from "@/features/projects/components/project-card";
import type { Project } from "@/features/projects/types";
import { BoxesIcon } from "lucide-react";

const breakpoints = { default: 4, 1280: 3, 1024: 2, 640: 1 };

export default function ProjectsPage() {
  const { data: projects, isError } = useProjects();

  if (isError)
    return (
      <div className="w-full h-full flex justify-center items-center">
        <EmptyPage />
      </div>
    );
  if (!projects) return null;

  return (
    <main className="relative z-20 flex h-full min-h-0 flex-col gap-4 overflow-hidden px-4 pt-6 pb-8 sm:px-5 md:px-6 lg:px-8">
      <header className="flex shrink-0 items-center gap-3">
        <BoxesIcon size={20} strokeWidth={1.5} />
        <h2 className="text-xl">Projects</h2>
      </header>
      <Masonry
        breakpointCols={breakpoints}
        className="flex min-h-0 w-auto flex-1 gap-2 overflow-y-auto scroll-fade-y scrollbar-none"
        columnClassName="flex flex-col gap-2"
      >
        {projects.map((project: Project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </Masonry>
    </main>
  );
}
