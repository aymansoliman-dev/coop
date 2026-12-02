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
import { UserSocialLinks } from "@/features/profiles/components/user-social-links";

export function BasicInfo() {
  const { data: profile, isPending } = useProfile();

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-end">
      <div className="flex">
        <Avatar className="h-24 w-24 lg:w-32 lg-32 border cursor-pointer">
          <AvatarImage src={profile.avatar} alt={profile.name} />
          <AvatarFallback className="text-6xl font-extralight">
            {avatarFallbackText(profile.name)}
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <div className="h-1/2 flex items-end p-4">
            <UserSocialLinks />
          </div>
          <div className="h-1/2 flex flex-col gap-1 px-4 py-2">
            <div className="flex gap-2 items-baseline">
              <h2 className="text-2xl">{profile.name}</h2>
              <span className="text-muted-foreground">@{profile.username}</span>
            </div>
            <div className="flex gap-2 text-sm">
              <CountryPreview name={profile.country} exact />
              <span>{profile.role}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="ml-auto flex gap-2 items-center">
        {!profile.isMe && <Button>Invite to project</Button>}
        {profile.isMe && (
          <Tooltip>
            <TooltipTrigger
              render={
                <Button variant="secondary" className="border aspect-square">
                  <Edit2Icon />
                </Button>
              }
            />
            <TooltipContent>Edit profile</TooltipContent>
          </Tooltip>
        )}
        <Tooltip>
          <TooltipTrigger
            render={
              <Button variant="secondary" className="border aspect-square">
                <Share2Icon />
              </Button>
            }
          />
          <TooltipContent>Share profile</TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
}
