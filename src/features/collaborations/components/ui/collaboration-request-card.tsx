import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowRightIcon,
  ArrowUpRightIcon,
  BoxIcon,
} from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/shared/components/ui/avatar";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/shared/components/ui/hover-card";
import { CountryPreview } from "@/shared/components/ui/country-flag";
import { avatarFallbackText } from "@/shared/lib/utils";
import type { ReceivedCollaborationRequest } from "@/features/collaborations/types";
import { Card } from "@/shared/components/ui/card";

export function CollaborationRequestCard({
  request,
}: {
  request: ReceivedCollaborationRequest;
}) {
  return (
    <div className="collaboration-request-card rounded-xl overflow-hidden border transition-opacity duration-200">
      <div className="flex items-center border-b">
        <HoverCard>
          <HoverCardTrigger
            render={
              <Link
                href={`/profile/${request.owner_id}`}
                aria-label={`View ${request.owner_name}'s profile`}
                className="flex w-full items-center gap-2 p-2 text-sm"
              />
            }
          >
            <Avatar className="rounded-lg overflow-hidden border">
              <AvatarImage
                src={request.owner_avatar ?? undefined}
                alt={request.owner_name}
              />
              <AvatarFallback>
                {avatarFallbackText(request.owner_name)}
              </AvatarFallback>
            </Avatar>
            <span>{request.owner_name}</span>
            <ArrowUpRightIcon className="ml-auto bg-accent rounded-full p-1" />
          </HoverCardTrigger>
          <HoverCardContent side="right" className="p-0 flex w-fit pr-2">
            <div className="flex gap-1 items-center">
              <Avatar className="size-14">
                <AvatarImage
                  src={request.owner_avatar ?? undefined}
                  alt={request.owner_name}
                />
                <AvatarFallback>
                  {avatarFallbackText(request.owner_name)}
                </AvatarFallback>
              </Avatar>
              <div className="p-2 flex flex-col gap-1">
                <div className="flex gap-2">
                  <h4 className="m-0">{request.owner_name}</h4>
                  <CountryPreview name={request.owner_country} exact />
                </div>
                {request.owner_role && (
                  <span className="text-muted-foreground text-xs">
                    {request.owner_role}
                  </span>
                )}
              </div>
            </div>
          </HoverCardContent>
        </HoverCard>
      </div>
      <Card className="rounded-none border-none bg-card text-card-foreground transition-colors hover:bg-secondary">
        <Link
          href={`/project/${request.project_id}`}
          aria-label={`View ${request.project_name}`}
          className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <div className="pointer-events-none relative flex items-center gap-3 p-4 pb-0">
            {request.project_logo ? (
              <Image
                src={request.project_logo}
                alt={`${request.project_name} logo`}
                width={32}
                height={32}
                unoptimized
                className="object-cover"
              />
            ) : (
              <BoxIcon
                size={32}
                strokeWidth={1}
                className="stroke-foreground"
              />
            )}

            <div className="min-w-0 flex-1">
              <h3 className="truncate text-lg font-semibold">
                {request.project_name}
              </h3>
            </div>
          </div>

          {request.project_statement && (
            <p className="mt-2 px-4 py-1 line-clamp-3 text-sm text-muted-foreground">
              {request.project_statement}
            </p>
          )}

          <div className="p-2">
            <ArrowRightIcon strokeWidth={1} className="ml-auto" />
          </div>

          <span className="sr-only">View project</span>
        </Link>
      </Card>
    </div>
  );
}
