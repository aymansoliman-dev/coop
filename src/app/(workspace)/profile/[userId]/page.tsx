"use client";

import { useProfile } from "@/features/profiles/hooks/use-profile";
import { EmptyPage } from "@/shared/components/empty-page";
import { BasicInfo } from "@/features/profiles/components/basic-info";
import { AboutUser } from "@/features/profiles/components/about-user";
import { UserStats } from "@/features/profiles/components/user-stats";
import { UserProjects } from "@/features/profiles/components/user-projects";
import { ProfileSkeleton } from "@/features/profiles/components/profile-skeleton";

export default function Profile() {
  const { data: profile, isPending } = useProfile();

  if (isPending) return <ProfileSkeleton />;
  if (!profile)
    return (
      <div className="w-full h-full flex justify-center items-center">
        <EmptyPage />
      </div>
    );

  const hasFullProfile = "isMe" in profile;

  return (
    <div className="flex h-full min-h-0 flex-col gap-6 px-4 pt-6 pb-4 sm:px-5 md:px-6 md:pt-8 lg:px-8">
      <div className="shrink-0">
        <BasicInfo />
      </div>

      <div className="scroll-fade-y scrollbar-none flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto *:shrink-0">
        {hasFullProfile ? (
          <>
            <AboutUser />
            <UserStats />
            <UserProjects />
          </>
        ) : (
          <p className="text-sm text-muted-foreground">
            This profile is private.
          </p>
        )}
      </div>
    </div>
  );
}
