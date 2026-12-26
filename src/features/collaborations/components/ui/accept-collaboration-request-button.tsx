import { Button } from "@/shared/components/ui/button";
import { useAcceptCollaborationRequest } from "../../hooks/use-accept-collaboration-request";
import { HandshakeIcon } from "lucide-react";
import { Spinner } from "@/shared/components/ui/spinner";

export function AcceptCollaborationRequestButton({
  collaborationRequestId,
  projectId,
}: {
  collaborationRequestId: string;
  projectId: string;
}) {
  const { mutate, isPending } = useAcceptCollaborationRequest();

  return (
    <Button
      onClick={() => mutate({ requestId: collaborationRequestId, projectId })}
      disabled={isPending}
    >
      {isPending ? <Spinner /> : <HandshakeIcon />}
      Accept Request
    </Button>
  );
}
