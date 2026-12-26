import {
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "@/shared/components/ui/avatar";
import { avatarFallbackText } from "@/shared/lib/utils";
import { useProfile } from "@/features/profiles/hooks/use-profile";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/shared/components/ui/tooltip";
import { Button } from "@/shared/components/ui/button";
import { Edit2Icon, Share2Icon } from "lucide-react";
import { CountryPreview } from "@/shared/components/ui/country-flag";
// import { UserSocialLinks } from "@/features/profiles/components/user-social-links";
import { ProjectsCollaborationInvitationDialog } from "@/features/collaborations/components/projects-collaboration-invitation-dialog";

export function BasicInfo() {
  const { data: profile } = useProfile();

  return (
    <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-end shrink-0">
      <div className="flex overflow-hidden bg-background z-20 w-full md:w-auto">
        <Avatar className="h-28 w-28 md:w-32 md:h-32 rounded-2xl overflow-hidden cursor-pointer">
          <AvatarImage src={profile.avatar} alt={profile.name} />
          <AvatarFallback className="text-5xl font-extralight">
            {avatarFallbackText(profile.name)}
          </AvatarFallback>
        </Avatar>
        <div className="flex items-center w-full px-6">
          <div className="flex flex-col gap-1">
            <div className="flex flex-col-reverse">
              <h2 className="text-xl md:text-2xl text-nowrap">
                {profile.name}
              </h2>
              <span className="text-muted-foreground text-sm">
                @{profile.username}
              </span>
            </div>
            <div className="flex gap-2 text-sm text-nowrap">
              <CountryPreview name={profile.country} exact />
              <span className="text-xs md:text-base">{profile.role}</span>
            </div>
          </div>
        </div>
      </div>
      <div>{/*<UserSocialLinks />*/}</div>
      <div className="ml-auto flex gap-2 items-center w-full sm:w-auto *:basis-1/2">
        {!profile.isMe && <ProjectsCollaborationInvitationDialog />}
        {profile.isMe && (
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="secondary"
                  className="border aspect-square flex-items-center gap-2 rounded-lg"
                >
                  <Edit2Icon className="size-3 sm:size-4" />
                  <span className="sm:hidden text-xs">Edit profile</span>
                </Button>
              }
            />
            <TooltipContent className="hidden sm:inline-flex">
              Edit profile
            </TooltipContent>
          </Tooltip>
        )}
        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                variant="secondary"
                className="border aspect-square flex items-center gap-2 rounded-lg"
              >
                <Share2Icon className="size-3 sm:size-4" />
                <span className="sm:hidden text-xs">Share profile</span>
              </Button>
            }
          />
          <TooltipContent className="hidden sm:inline-flex">
            Share profile
          </TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
}
