import { BoxIcon, BoxIconSkeleton } from "@/assets/icons";
import { useProject } from "@/features/projects/hooks/use-project";
import { ProjectStatement } from "@/features/projects/components/ui/project-statement";
import { ProjectCollaborators } from "@/features/collaborations/components/project-collaborators";
import { ProjectStack } from "@/features/stack/components/project-stack";
import { TasksTable } from "@/features/tasks/components/tasks-table";
import Image from "next/image";
import { cn } from "cn";

export default function ProjectOverview({ className }: { className?: string }) {
  const { data: project = {}, isPending } = useProject();

  return (
    <div className={cn(className, "flex flex-col h-full")}>
      <div className="relative z-20 flex items-center gap-4 pt-6 pb-8 px-4 lg:px-8">
        <div className="w-24 aspect-square select-none">
          {isPending ? (
            <BoxIconSkeleton
              size="full"
              className="text-muted-foreground/30"
              strokeWidth={1}
            />
          ) : project.logo ? (
            <Image
              quality={100}
              src={project.logo}
              alt={project.name + " logo"}
              className="h-full w-full object-cover object-center"
              width={32}
              height={32}
              unoptimized
            />
          ) : (
            <BoxIcon
              color={project.theme}
              fill={project.theme}
              size="full"
              strokeWidth={1}
              className="stroke-foreground"
            />
          )}
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="text-[min(9vmin,2.5rem)] font-bold">{project.name}</h2>
          <ProjectStack />
        </div>
      </div>
      <div className="flex border mx-4 lg:mx-8 empty:hidden">
        {(project.is_collaborator || project.is_owner) && (
          <ProjectStatement statement={project.statement} />
        )}
        <ProjectCollaborators />
      </div>
      {!(project.is_collaborator || project.is_owner) && project.statement && (
        <div className="mx-4 lg:mx-8 mt-4 ">
          <h4 className="text-xl">Project Statement</h4>
          <p className="text-sm mt-2 text-muted-foreground">
            {project.statement}
          </p>
        </div>
      )}
      {(project.is_collaborator || project.is_owner) && <TasksTable />}
    </div>
  );
}
