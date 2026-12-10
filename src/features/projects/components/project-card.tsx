import type { Project } from "@/features/projects/types";
import Link from "next/link";
import Image from "next/image";
import { RoleIcon } from "@/assets/icons";
import { BoxIcon } from "lucide-react";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link key={project.id} href={`/project/${project.id}`}>
      <div
        key={project.id}
        className="rounded-xl flex min-h-16 w-full flex-col justify-center gap-2 overflow-hidden border bg-card p-5 text-card-foreground transition-colors hover:bg-secondary"
      >
        <div className="flex items-center justify-start gap-2.5 w-full">
          <div>
            {project.logo ? (
              <Image
                src={project.logo}
                alt={project.name}
                width={24}
                height={24}
                unoptimized
                className="shrink-0 object-cover object-center"
              />
            ) : (
              <BoxIcon
                color={project.theme}
                fill={project.theme}
                size={24}
                strokeWidth={1}
                className="stroke-foreground"
              />
            )}
          </div>
          <h3 className="text-lg">{project.name}</h3>
          <RoleIcon role={project.role} className="ml-auto mr-1" size={20} />
        </div>
        {project.statement && (
          <p className="text-[0.8rem] text-muted-foreground line-clamp-4">
            {project.statement}
          </p>
        )}
      </div>
    </Link>
  );
}
