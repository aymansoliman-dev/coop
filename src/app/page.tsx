"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useMe } from "@/features/auth/hooks/use-me";
import { LandingPage } from "@/shared/components/landing-page";
import { AppLoader } from "@/shared/components/app-loader";

export default function Home() {
  const router = useRouter();
  const { data: me, isPending } = useMe();

  useEffect(() => {
    if (me) router.replace("/dashboard");
  }, [me, router]);

  if (isPending || me) return <AppLoader />;

  return <LandingPage />;
}
