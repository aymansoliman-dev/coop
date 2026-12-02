import Link from "next/link";
import type { ComponentType, SVGProps } from "react";

import type {
  ProfileSocialLink,
  SocialPlatform,
} from "@/features/profiles/types";
import { useProfile } from "@/features/profiles/hooks/use-profile";

import {
  GitHubIcon,
  LinkedInIcon,
  BlueSkyIcon,
  PortfolioIcon,
  XIcon,
  MediumIcon,
} from "@/assets/icons";

const socialPlatforms = {
  gitHub: GitHubIcon,
  linkedIn: LinkedInIcon,
  blueSky: BlueSkyIcon,
  portfolio: PortfolioIcon,
  x: XIcon,
  medium: MediumIcon,
} satisfies Record<SocialPlatform, ComponentType<SVGProps<SVGSVGElement>>>;

export function UserSocialLinks() {
  const { data: profile, isPending } = useProfile();

  if (isPending || !profile || !("socialLinks" in profile)) {
    return null;
  }

  if (!profile.socialLinks.length) return null;

  return (
    <div className="flex items-center gap-3">
      {profile.socialLinks.map((link: ProfileSocialLink) => {
        const Icon = socialPlatforms[link.platform];

        return (
          <Link
            key={link.platform}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.platform}
            className="text-muted-foreground transition-colors hover:text-foreground z-50"
          >
            <Icon className="size-4 lg:size-5" />
          </Link>
        );
      })}
    </div>
  );
}
