"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useMe } from "@/features/auth/hooks/use-me";
import { LandingPage } from "@/shared/components/landing-page";
import { Spinner } from "@/shared/components/ui/spinner";

export default function Home() {
  const router = useRouter();
  const { data: me, isPending } = useMe();

  useEffect(() => {
    if (me) router.replace("/dashboard");
  }, [me, router]);

  if (isPending || me) {
    return (
      <div className="flex h-dvh w-dvw items-center justify-center" aria-label="Loading">
        <Spinner className="size-8" />
      </div>
    );
  }

  return <LandingPage />;
}
