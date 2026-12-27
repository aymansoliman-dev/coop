"use client";

import { useRouter } from "next/navigation";
import { useMe } from "@/features/auth/hooks/use-me";
import { AppLoader } from "@/shared/components/app-loader";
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

  if (isPending) return <AppLoader />;
  if (me) return null; // redirecting

  return <>{children}</>;
}
