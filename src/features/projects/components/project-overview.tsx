import { BoxIcon, FileTextIcon } from "lucide-react";
import { useProject } from "@/features/projects/hooks/use-project";
// import { ProjectStatement } from "@/features/projects/components/ui/project-statement";
import { ProjectCollaborators } from "@/features/collaborations/components/project-collaborators";
// import { ProjectStack } from "@/features/stack/components/project-stack";
import { TasksTable } from "@/features/tasks/components/tasks-table";
import Image from "next/image";
import { cn } from "cn";
import { ProjectCollaborationRequestActions } from "@/features/collaborations/components/ui/project-collaboration-request-actions";

export default function ProjectOverview({ className }: { className?: string }) {
  const { data: project = {}, isFetching, isError } = useProject();
  const canViewTasks =
    !isFetching &&
    !isError &&
    project.is_pending_invite !== true &&
    (project.is_owner === true || project.is_collaborator === true);

  return (
    <div className={cn(className, "flex flex-col h-full")}>
      <div className="relative z-20 flex items-center gap-4 pt-6 pb-5 px-4 sm:px-5 md:px-6 lg:px-8">
        <div className="w-24 aspect-square select-none">
          {project.logo ? (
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
              color={project.theme ?? ""}
              fill={project.theme ?? ""}
              size="full"
              strokeWidth={1}
              className="stroke-foreground"
            />
          )}
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="text-[min(9vmin,2.5rem)] font-bold">{project.name}</h2>
        </div>
        <ProjectCollaborators />
      </div>
      {project.is_pending_invite && <ProjectCollaborationRequestActions />}
      {!(project.is_collaborator || project.is_owner) && project.statement && (
        <div className="px-4 sm:px-5 md:px-6 lg:px-8 ">
          <div className="flex items-center gap-2">
            <FileTextIcon />
            <h4 className="text-xl">Project Statement</h4>
          </div>
          <p className="text-sm mt-2 text-muted-foreground">
            {project.statement}
          </p>
        </div>
      )}
      {/* <div className="mx-4 mt-4 lg:mx-8">
        <ProjectStack />
      </div>' */}
      {canViewTasks && <TasksTable />}
    </div>
  );
}
