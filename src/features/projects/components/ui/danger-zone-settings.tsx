import { Button } from "@/shared/components/ui/button";
import { useDeleteProject } from "../../hooks/use-delete-project";
import { AlertTriangleIcon } from "lucide-react";
import { useParams } from "next/navigation";

export default function DangerZoneSettings() {
  const { mutate: deleteProject } = useDeleteProject();
  const { projectId } = useParams<{ projectId: string }>();

  return (
    <section
      className="rounded-2xl border border-destructive/40 bg-card p-5 sm:p-6"
      aria-labelledby="danger-zone-heading"
    >
      <div className="mb-5 border-b border-destructive/20 pb-5">
        <div className="flex items-center gap-2 text-destructive">
          <AlertTriangleIcon aria-hidden="true" className="size-4" />
          <h4
            id="danger-zone-heading"
            className="text-lg font-semibold tracking-tight"
          >
            Danger zone
          </h4>
        </div>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          Destructive actions that permanently affect this project.
        </p>
      </div>
      <div className="flex flex-col gap-4 rounded-md border border-destructive/20 bg-destructive/5 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium">Delete this project</p>
          <p className="mt-1 max-w-lg text-sm leading-relaxed text-muted-foreground">
            Permanently remove this project and its associated data. This action
            cannot be undone.
          </p>
        </div>
        <Button
          variant="destructive"
          className="shrink-0"
          onClick={() => deleteProject(projectId)}
        >
          Delete project
        </Button>
      </div>
    </section>
  );
}
