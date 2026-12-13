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
    <div className="flex flex-col md:flex-row gap-4 items-start md:items-end">
      <div className="flex border rounded-2xl overflow-hidden bg-background z-20 w-full md:w-auto">
        <Avatar className="h-24 w-24 md:w-32 md:h-32 cursor-pointer">
          <AvatarImage src={profile.avatar} alt={profile.name} />
          <AvatarFallback className="text-6xl font-extralight">
            {avatarFallbackText(profile.name)}
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-row-reverse items-center md:items-start md:flex-col h-24 md:h-32 p-4 gap-4 justify-between w-full md:w-auto">
          <UserSocialLinks />
          <div className="flex flex-col gap-1">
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
      <div className="ml-auto flex gap-2 items-center w-full md:w-auto *:grow">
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
                  className="border aspect-square flex-items-center gap-2 rounded-lg"
                >
                  <Edit2Icon className="size-3 md:size-4" />
                  <span className="md:hidden text-xs">Edit profile</span>
                </Button>
              }
            />
            <TooltipContent className="hidden md:inline-flex">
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
                <Share2Icon className="size-3 md:size-4" />
                <span className="md:hidden text-xs">Share profile</span>
              </Button>
            }
          />
          <TooltipContent className="hidden md:inline-flex">
            Share profile
          </TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
}
