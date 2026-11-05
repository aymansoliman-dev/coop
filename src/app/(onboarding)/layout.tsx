"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useMe } from "@/features/auth/hooks/use-me";
import { Spinner } from "@/shared/components/ui/spinner";

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { data: me, isPending } = useMe();

  useEffect(() => {
    if (isPending) return;
    if (!me) router.replace("/login");
    else if (me.onboarded) router.replace("/dashboard");
  }, [isPending, me, router]);

  if (isPending || !me || me.onboarded)
    return (
      <div className="h-dvh w-dvw flex justify-center items-center">
        <Spinner className="size-8" />
      </div>
    );

  return <>{children}</>;
}
