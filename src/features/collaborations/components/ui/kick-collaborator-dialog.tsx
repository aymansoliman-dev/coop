import { useState } from "react";
import type { Collaborator } from "@/features/collaborations/types";
import { Button } from "@/shared/components/ui/button";
import { UserXIcon } from "lucide-react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogClose,
} from "@/shared/components/ui/dialog";
import HoldButton from "@/shared/components/ui/hold-button";
import { useKickCollaborator } from "../../hooks/use-kick-collaborator";

export function KickCollaboratorDialog({
  collaborator,
}: {
  collaborator: Collaborator;
}) {
  const { mutate: kickCollaborator, isPending } = useKickCollaborator();
  const [open, setOpen] = useState(false);
  const { id: collaboratorId, name: collaboratorName } = collaborator;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button variant="destructive" disabled={isPending}>
            Kick
          </Button>
        }
      />
      <DialogContent>
        <b className="font-normal pr-8">
          Are you sure you want to kick{" "}
          <span className="font-bold">{collaboratorName}</span> out of this
          project?
        </b>
        <div className="flex justify-end gap-2">
          <DialogClose
            render={
              <Button variant="outline" disabled={isPending}>
                Cancel
              </Button>
            }
          />
          <HoldButton
            disabled={isPending}
            icon={UserXIcon}
            label="Hold to kick"
            holdingLabel="Kicking..."
            completeLabel="Kicked"
            onHoldComplete={() =>
              kickCollaborator(
                { collaboratorId, collaboratorName },
                { onSuccess: () => setOpen(false) },
              )
            }
            className="min-w-36"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}