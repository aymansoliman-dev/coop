"use client";

import { useProfile } from "@/features/profiles/hooks/use-profile";
import type { Project } from "@/features/projects/types";
import Masonry from "react-masonry-css";
import { ProjectCard } from "@/features/projects/components/project-card";
import { BoxesIcon } from "lucide-react";

const breakpoints = { default: 4, 1280: 3, 1024: 2, 640: 1 };

export function UserProjects() {
  const { data: profile, isPending } = useProfile();

  if (isPending || !profile) return null; // or a skeleton

  return (
    <div>
      <div className="flex items-center gap-2 mb-2 ">
        <BoxesIcon size={16} strokeWidth={1.25} />
        <h3 className="text-lg">Projects</h3>
      </div>
      <Masonry
        breakpointCols={breakpoints}
        className="flex w-auto gap-2"
        columnClassName="flex flex-col gap-2"
      >
        {profile.projects.map((project: Project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </Masonry>
    </div>
  );
}
