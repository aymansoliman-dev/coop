import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader } from "@/shared/components/ui/card";
import { useDeleteProject } from "../../hooks/use-delete-project";

export default function DangerZoneSettings() {
  const { mutate: deleteProject } = useDeleteProject()

    return (
        <Card id="danger-zone" className="rounded-none">
            <CardHeader className="text-2xl font-bold">Danger Zone</CardHeader>
            <CardDescription className="px-(--card-spacing) text-xs">Delete this project and all of its data.</CardDescription>
            <CardContent>
                <p>This action cannot be undone.</p>
            </CardContent>
            <CardFooter className="justify-end rounded-none p-0">
                <Button variant="destructive" onClick={deleteProject}>Delete Project</Button>
            </CardFooter>
        </Card>
    )
}
