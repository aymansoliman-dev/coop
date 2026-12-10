"use client";

import { useProfile } from "@/features/profiles/hooks/use-profile";
import { EmptyPage } from "@/shared/components/empty-page";
import { BasicInfo } from "@/features/profiles/components/basic-info";
import { AboutUser } from "@/features/profiles/components/about-user";
import { UserStats } from "@/features/profiles/components/user-stats";
import { UserProjects } from "@/features/profiles/components/user-projects";

export default function Profile() {
  const { data: profile, isPending } = useProfile();

  if (isPending) return null;
  if (!profile)
    return (
      <div className="w-full h-full flex justify-center items-center">
        <EmptyPage />
      </div>
    );

  return (
    <div
      className="px-4 sm:px-5 md:px-6 lg:px-8 py-4 h-full"
      style={
        {
          "--theme": profile.profile_theme,
        } as React.CSSProperties
      }
    >
      <div className="h-18 md:h-24 absolute left-0 right-0 top-0 border-b"></div>
      <div className="mt-2 md:mt-4 flex flex-col gap-6">
        <BasicInfo />
        <AboutUser />
        <UserStats />
        {(!profile.projects || profile.projects.length !== 0) && (
          <UserProjects />
        )}
      </div>
    </div>
  );
}
