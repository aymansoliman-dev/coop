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
import { Edit2Icon, Share2Icon, UserPlus2Icon } from "lucide-react";
import { CountryPreview } from "@/shared/components/ui/country-flag";
import { UserSocialLinks } from "@/features/profiles/components/user-social-links";

export function BasicInfo() {
  const { data: profile } = useProfile();

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-end">
      <div className="flex">
        <Avatar className="h-24 w-24 md:w-32 md:h-32 border cursor-pointer">
          <AvatarImage src={profile.avatar} alt={profile.name} />
          <AvatarFallback className="text-6xl font-extralight">
            {avatarFallbackText(profile.name)}
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-col h-24 md:h-32">
          <div className="h-1/2 flex items-end p-3 md:p-4">
            <UserSocialLinks />
          </div>
          <div className="h-1/2 flex flex-col gap-1 px-3 md:px-4 py-1 md:py-2">
            <div className="flex gap-2 items-baseline">
              <h2 className="text-xl md:text-2xl text-nowrap">
                {profile.name}
              </h2>
              <span className="text-muted-foreground hidden md:inline-flex">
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
      <div className="ml-auto flex gap-2 items-center w-full sm:w-auto *:grow">
        {!profile.isMe && (
          <Button>
            <UserPlus2Icon />
            Invite to project
          </Button>
        )}
        {profile.isMe && (
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="secondary"
                  className="border aspect-square flex-items-center gap-2"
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
                className="border aspect-square flex items-center gap-2"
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
