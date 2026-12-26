import { BanIcon } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { useRejectCollaborationRequest } from "../../hooks/use-reject-collaboration-request";
import { Spinner } from "@/shared/components/ui/spinner";
import HoldButton from "@/shared/components/ui/hold-button";

export function RejectCollaborationRequestButton({
  collaborationRequestId,
  projectId,
}: {
  collaborationRequestId: string;
  projectId: string;
}) {
  const { mutate, isPending } = useRejectCollaborationRequest();

  return (
    <HoldButton
      disabled={isPending}
      label="Hold to reject"
      holdingLabel="Rejecting..."
      completeLabel="Rejected"
      onHoldComplete={() =>
        mutate({ requestId: collaborationRequestId, projectId })
      }
    >
      Hold to reject
    </HoldButton>
  );
}
