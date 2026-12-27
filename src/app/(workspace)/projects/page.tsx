"use client";

import { EmptyPage } from "@/shared/components/empty-page";
import { DataEmptyState } from "@/shared/components/data-empty-state";
import { useProjects } from "@/features/projects/hooks/use-projects";
import Masonry from "react-masonry-css";
import { ProjectCard } from "@/features/projects/components/project-card";
import { ProjectMasonrySkeleton } from "@/features/projects/components/ui/project-card-skeleton";
import type { Project } from "@/features/projects/types";
import { BoxesIcon } from "lucide-react";

const breakpoints = { default: 4, 1280: 3, 1024: 2, 640: 1 };
const masonryClassName =
  "flex min-h-0 w-auto flex-1 gap-2 overflow-y-auto scroll-fade-y scrollbar-none";

export default function ProjectsPage() {
  const { data: projects, isPending, isError } = useProjects();

  if (isError)
    return (
      <div className="w-full h-full flex justify-center items-center">
        <EmptyPage />
      </div>
    );

  return (
    <main className="relative z-20 flex h-full min-h-0 flex-col gap-4 overflow-hidden px-4 pt-6 pb-8 sm:px-5 md:px-6 lg:px-8">
      <header className="flex shrink-0 items-center gap-3">
        <BoxesIcon size={20} strokeWidth={1.5} />
        <h2 className="text-xl">Projects</h2>
      </header>
      {isPending ? (
        <ProjectMasonrySkeleton className={masonryClassName} />
      ) : !projects?.length ? (
        <DataEmptyState
          icon={BoxesIcon}
          title="No projects yet"
          description="Projects you create or join will appear here. Use New Project in the sidebar to start one."
        />
      ) : (
        <Masonry
          breakpointCols={breakpoints}
          className={masonryClassName}
          columnClassName="flex flex-col gap-2"
        >
          {projects.map((project: Project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </Masonry>
      )}
    </main>
  );
}
