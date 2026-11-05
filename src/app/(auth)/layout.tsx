"use client";

import { useRouter } from "next/navigation";
import { useMe } from "@/features/auth/hooks/use-me";
import { Spinner } from "@/shared/components/ui/spinner";
import { useEffect } from "react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { data: me, isPending } = useMe();

  // Avoid flashing the form for users who are about to be redirected
  useEffect(() => {
    if (isPending || !me) return;
    router.replace(me.onboarded ? "/dashboard" : "/onboarding");
  }, [isPending, me, router]);

  if (isPending)
    return (
      <div className="h-dvh w-dvw flex justify-center items-center">
        <Spinner className="size-8" />
      </div>
    ); // or a spinner while redirecting
  if (me) return null; // redirecting

  return <>{children}</>;
}
