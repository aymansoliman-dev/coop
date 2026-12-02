"use client";

import { useRouter } from "next/navigation";
import { useMe } from "@/features/auth/hooks/use-me";
import { Spinner } from "@/shared/components/ui/spinner";
import Link from "next/link";

export default function Home() {
  const router = useRouter();
  const { data: me, isPending } = useMe();

  if (isPending)
    return (
      <div className="h-dvh w-dvw flex justify-center items-center">
        <Spinner className="size-8" />
      </div>
    ); // or a spinner while redirecting
  if (me) router.replace("/dashboard");

  return (
    <div>
      <h1>Supposed to be landing page :)</h1>
      <Link href="/login">login</Link>
    </div>
  );
}
