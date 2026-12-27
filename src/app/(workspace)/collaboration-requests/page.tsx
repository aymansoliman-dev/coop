"use client";

import { useReceivedCollaborationRequests } from "@/features/collaborations/hooks/use-received-collaboration-requests";
import { UsersRoundCollaborationIcon } from "lucide-react";
import { CollaborationRequestCard } from "@/features/collaborations/components/ui/collaboration-request-card";
import { CollaborationRequestMasonrySkeleton } from "@/features/collaborations/components/ui/collaboration-request-card-skeleton";
import { DataEmptyState } from "@/shared/components/data-empty-state";
import Masonry from "react-masonry-css";

const breakpoints = { default: 4, 1280: 3, 1024: 2, 640: 1 };

export default function CollaborationRequestsPage() {
  const {
    data: receivedCollaborationRequests = [],
    isPending,
    isError,
    error,
  } = useReceivedCollaborationRequests();

  return (
    <main className="relative z-20 flex min-h-0 flex-col gap-6 overflow-y-auto px-4 pt-6 pb-8 sm:px-5 md:px-6 lg:px-8">
      <header className="flex items-center gap-3">
        <UsersRoundCollaborationIcon size={20} aria-hidden="true" />
        <h1 className="text-xl font-semibold">Collaboration Requests</h1>
      </header>

      {isPending ? (
        <CollaborationRequestMasonrySkeleton />
      ) : isError ? (
        <p
          className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
          role="alert"
        >
          {error instanceof Error
            ? error.message
            : "Could not load collaboration requests."}
        </p>
      ) : receivedCollaborationRequests.length === 0 ? (
        <DataEmptyState
          icon={UsersRoundCollaborationIcon}
          title="No collaboration requests yet"
          description="When someone invites you to collaborate on a project, their request will land here so you can accept or decline it."
        />
      ) : (
        <Masonry
          breakpointCols={breakpoints}
          className="collaboration-request-grid flex w-auto gap-2"
          columnClassName="flex flex-col gap-2"
        >
          {receivedCollaborationRequests.map((request) => (
            <CollaborationRequestCard key={request.id} request={request} />
          ))}
        </Masonry>
      )}
    </main>
  );
}
