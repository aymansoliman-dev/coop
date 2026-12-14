import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LandingThemeToggle } from "@/shared/components/landing-theme-toggle";

export function AuthPageShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="landing-page flex min-h-svh flex-col bg-landing-paper text-landing-ink lg:flex-row">
      <aside className="landing-hero flex items-center justify-between gap-4 border-b border-landing-ink/10 bg-landing-surface px-6 py-4 lg:w-[46%] lg:flex-col lg:items-stretch lg:gap-8 lg:border-r lg:border-b-0 lg:p-10">
        <Link
          href="/"
          aria-label="Coop home"
          className="inline-flex w-fit items-center gap-2"
        >
          <Image src="/coop.svg" width={34} height={34} alt="" />
          <span className="text-3xl font-bold tracking-tight">coop.</span>
        </Link>
        <div className="hidden max-w-xl flex-col gap-4 lg:flex">
          <span className="text-xs font-semibold uppercase tracking-widest text-landing-purple">
            A home for making things
          </span>
          <p className="text-balance text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Good ideas are better together
            <span className="text-landing-purple">.</span>
          </p>
          <p className="max-w-md text-base leading-relaxed text-landing-ink/70">
            Bring your projects, your people, and your progress together in one
            place.
          </p>
        </div>
        <div
          className="auth-visual hidden min-h-40 items-center justify-center rounded-lg p-6 lg:flex [@media(max-height:760px)]:hidden"
          aria-hidden="true"
        >
          <div className="w-full max-w-xs rounded-md border border-landing-ink/10 bg-landing-paper p-4 text-landing-ink shadow-xl">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span>Your workspace</span>
              <span className="text-landing-purple">•••</span>
            </div>
            <p className="mt-4 text-sm font-medium">A little more together.</p>
            <div className="mt-4 flex gap-2">
              <span className="h-1.5 w-20 rounded-full bg-landing-purple" />
              <span className="h-1.5 w-12 rounded-full bg-landing-surface" />
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between gap-4 lg:border-t lg:border-landing-ink/20 lg:pt-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium hover:text-landing-purple"
          >
            Back to home <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <LandingThemeToggle />
        </div>
      </aside>
      <section className="flex flex-1 items-center justify-center px-6 py-5 sm:px-10 lg:py-6">
        <div className="w-full max-w-md">{children}</div>
      </section>
    </main>
  );
}
