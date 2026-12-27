"use client";

import { useProfile } from "@/features/profiles/hooks/use-profile";
import type { Project } from "@/features/projects/types";
import Masonry from "react-masonry-css";
import { ProjectCard } from "@/features/projects/components/project-card";
import { DataEmptyState } from "@/shared/components/data-empty-state";
import { BoxesIcon } from "lucide-react";

const breakpoints = { default: 4, 1280: 3, 1024: 2, 640: 1 };

export function UserProjects() {
  const { data: profile } = useProfile();

  if (!profile) return null;

  return (
    <div>
      <div className="flex items-center gap-2 mb-2 ">
        <BoxesIcon size={16} strokeWidth={1.25} />
        <h3 className="text-lg">Projects</h3>
      </div>
      {profile.projects?.length ? (
        <Masonry
          breakpointCols={breakpoints}
          className="flex w-auto gap-2"
          columnClassName="flex flex-col gap-2"
        >
          {profile.projects.map((project: Project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </Masonry>
      ) : (
        <DataEmptyState
          icon={BoxesIcon}
          title="No projects yet"
          description="Projects this person creates or joins will appear here."
          className="min-h-56"
        />
      )}
    </div>
  );
}
