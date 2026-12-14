import { Button } from "@/shared/components/ui/button";
import { useDeleteProject } from "../../hooks/use-delete-project";

export default function DangerZoneSettings() {
  const { mutate: deleteProject } = useDeleteProject();

  return (
    <div id="danger-zone">
      <h4>Danger Zone</h4>
      <div>
        <Button variant="destructive" onClick={() => deleteProject()}>
          Delete Project
        </Button>
      </div>
    </div>
  );
}
