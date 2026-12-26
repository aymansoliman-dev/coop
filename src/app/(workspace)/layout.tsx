"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { SidebarInset, SidebarProvider } from "@/shared/components/ui/sidebar";
import { AppSidebar } from "@/shared/components/app-sidebar";
import { SiteHeader } from "@/shared/components/site-header";
import { Spinner } from "@/shared/components/ui/spinner";
import { useMe } from "@/features/auth/hooks/use-me";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { data: me, isPending } = useMe();
  const router = useRouter();

  useEffect(() => {
    if (isPending) return;
    if (!me) router.replace("/login");
    else if (!me.onboarded) router.replace("/onboarding");
  }, [isPending, me, router]);

  if (isPending || !me || !me.onboarded)
    return (
      <div className="h-dvh w-dvw flex justify-center items-center">
        <Spinner className="size-8" />
      </div>
    );

  return (
    <SidebarProvider
      className="grid! h-dvh w-dvw min-h-0 min-w-0 grid-cols-[auto_minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)]"
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 64)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <div className="row-span-2 min-h-0">
        <AppSidebar variant="inset" />
      </div>

      <div className="min-h-0 min-w-0 bg-background text-foreground">
        <SiteHeader />

        <SidebarInset>
          <div className="relative min-h-0 min-w-0">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-56"
            />
            <div className="relative z-10 h-full min-h-0 min-w-0">
              {children}
            </div>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
