import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";
import { LandingThemeToggle } from "./landing-theme-toggle";

const features = [
  {
    title: "Give ideas a home",
    copy: "Bring the context, the work, and the people behind a project into one place.",
    tag: "PROJECTS",
  },
  {
    title: "Know what comes next",
    copy: "Keep tasks, priorities, and progress in view without losing sight of the bigger picture.",
    tag: "TASKS",
  },
  {
    title: "Make it together",
    copy: "Bring collaborators into the work and give everyone a place to contribute.",
    tag: "PEOPLE",
  },
];

const steps = [
  {
    number: "01",
    title: "Start with a project",
    copy: "Give your idea a name and a place to grow.",
  },
  {
    number: "02",
    title: "Bring your people",
    copy: "Invite the collaborators who will help make it happen.",
  },
  {
    number: "03",
    title: "Make a little progress",
    copy: "Add tasks, set priorities, and keep moving together.",
  },
];

const primaryButton =
  "inline-flex min-h-12 items-center justify-between gap-8 rounded-md bg-landing-ink px-5 py-3 text-sm font-semibold !text-landing-paper transition-colors hover:bg-landing-purple focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-landing-purple";
const eyebrow = "text-xs font-semibold uppercase tracking-[.12em]";

function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Coop home"
      className="inline-flex shrink-0 items-center gap-1.5 sm:gap-2.5"
    >
      <Image
        src="/coop.svg"
        width={34}
        height={34}
        alt=""
        className="size-7 shrink-0 sm:size-8.5"
      />
      <span
        className={`text-[1.4rem] leading-none font-bold tracking-[-.075em] sm:text-[1.7rem] ${inverse ? "text-landing-paper!" : "text-landing-ink!"}`}
      >
        coop.
      </span>
    </Link>
  );
}

function FeatureVisual({ index }: { index: number }) {
  return (
    <div
      className={`feature-visual feature-visual-${index} flex h-60 items-center justify-center overflow-hidden p-6`}
      aria-hidden="true"
    >
      {index === 0 ? (
        <div className="w-full max-w-56 rounded-md border border-landing-ink/10 bg-landing-paper p-4 text-landing-ink shadow-xl">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span>Brand refresh</span>
            <span className="text-landing-purple">•••</span>
          </div>
          <div className="mt-6 h-1.5 rounded-full bg-landing-surface">
            <div className="h-full w-2/3 rounded-full bg-landing-purple" />
          </div>
          <div className="mt-3 flex justify-between text-xs text-landing-ink/60">
            <span>Project progress</span>
            <span>In progress</span>
          </div>
        </div>
      ) : index === 1 ? (
        <div className="w-full max-w-56 rounded-md border border-landing-ink/10 bg-landing-paper p-4 text-landing-ink shadow-xl">
          <div className="text-xs font-semibold">This week</div>
          {["Gather ideas", "Review together", "Share the work"].map(
            (task, i) => (
              <div
                key={task}
                className="flex items-center gap-2 border-t border-landing-ink/10 py-3 text-xs first:mt-3"
              >
                <span
                  className={`flex size-4 items-center justify-center rounded border ${i === 0 ? "border-landing-purple bg-landing-purple text-landing-paper" : "border-landing-ink/25"}`}
                >
                  {i === 0 && <Check size={12} />}
                </span>
                {task}
              </div>
            ),
          )}
        </div>
      ) : (
        <div className="w-full max-w-56 rounded-md border border-landing-ink/10 bg-landing-paper p-4 text-landing-ink shadow-xl">
          <div className="text-xs font-semibold">Your people</div>
          <div className="mt-5 flex [&_span+span]:-ml-2">
            {["A", "J", "M", "+"].map((initial, i) => (
              <span
                key={initial}
                className={`flex size-10 items-center justify-center rounded-full border-2 border-landing-paper text-xs font-semibold ${i % 2 ? "bg-landing-lavender text-landing-on-cyan" : "bg-landing-purple text-landing-paper"}`}
              >
                {initial}
              </span>
            ))}
          </div>
          <p className="mt-4 text-xs text-landing-ink/60">
            Better work, together.
          </p>
        </div>
      )}
    </div>
  );
}

function ProjectPreview() {
  return (
    <div className="product-surface rounded-lg border border-landing-ink/10 bg-landing-surface p-4 sm:p-8 lg:p-12">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-md border border-landing-ink/15 bg-landing-paper shadow-xl shadow-landing-ink/5">
        <div className="flex items-center justify-between gap-4 border-b border-landing-ink/10 px-5 py-4 text-sm sm:px-7">
          <div className="flex items-center gap-3">
            <Image src="/coop.svg" alt="" width={26} height={26} />
            <span className="font-semibold">Your workspace</span>
            <span className="text-landing-ink/50">/</span>
            <span className="text-landing-ink/65">Project overview</span>
          </div>
          <span className="hidden rounded-full bg-landing-surface px-3 py-1 text-xs font-medium sm:inline-flex">
            In progress
          </span>
        </div>
        <div className="grid gap-8 p-5 sm:p-7 md:grid-cols-[1fr_1.15fr] md:gap-12">
          <div className="flex flex-col items-start gap-4">
            <span className="rounded bg-landing-surface px-2 py-1 font-mono text-xs text-landing-purple">
              PROJECT / OVERVIEW
            </span>
            <h3 className="text-balance text-3xl font-semibold tracking-[-.05em] sm:text-4xl">
              Something good is brewing.
            </h3>
            <p className="max-w-sm text-sm leading-relaxed text-landing-ink/65">
              A little space for the ideas, people, and details that make a
              project happen.
            </p>
            <div className="flex items-center gap-3 pt-3">
              <div
                className="flex [&_span+span]:-ml-2"
                aria-label="Three collaborators"
              >
                {["A", "J", "M"].map((initial, i) => (
                  <span
                    key={initial}
                    className={`flex size-8 items-center justify-center rounded-full border-2 border-landing-paper text-xs font-bold ${i === 1 ? "bg-landing-lavender text-landing-on-cyan" : "bg-landing-purple text-landing-paper"}`}
                  >
                    {initial}
                  </span>
                ))}
              </div>
              <span className="text-xs text-landing-ink/60">
                Making it together
              </span>
            </div>
          </div>
          <div className="rounded-md border border-landing-ink/10 bg-landing-surface/50 p-5">
            <div className="flex items-center justify-between pb-4 text-sm font-semibold">
              <span>Next up</span>
              <Plus size={16} aria-hidden="true" />
            </div>
            <div className="flex items-center gap-3 border-t border-landing-ink/10 py-4 text-sm">
              <span className="flex size-5 items-center justify-center rounded bg-landing-purple text-landing-paper">
                <Check size={14} aria-hidden="true" />
              </span>
              <span>Bring the idea to life</span>
              <span className="ml-auto text-xs text-landing-ink/60">Done</span>
            </div>
            <div className="flex items-center gap-3 border-t border-landing-ink/10 py-4 text-sm">
              <span className="size-5 rounded border border-landing-ink/30" />
              <span>Make the next thing happen</span>
            </div>
            <div className="flex items-center gap-3 border-t border-landing-ink/10 pt-4 text-sm">
              <span className="size-5 rounded border border-landing-ink/30" />
              <span>Share it with the team</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LandingPage() {
  return (
    <main className="landing-page overflow-hidden bg-landing-paper font-sans text-landing-ink">
      <div className="mx-auto max-w-[1600px]">
        <header className="flex h-20 items-center justify-between gap-3 border-b border-landing-ink/15 px-4 sm:gap-5 sm:px-6 lg:px-12">
          <Brand />
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-9 text-sm font-medium lg:flex [&_a:hover]:text-landing-purple!"
          >
            <a href="#features">The idea</a>
            <a href="#how-it-works">How it works</a>
            <a href="#questions">Questions</a>
          </nav>
          <div className="flex shrink-0 items-center justify-end gap-3 text-sm font-semibold sm:gap-5">
            <Link
              href="/login"
              className="inline-flex min-h-11 items-center whitespace-nowrap hover:text-landing-purple!"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-md bg-landing-ink px-3 py-3 text-landing-paper! transition-colors hover:bg-landing-purple sm:gap-3 sm:px-4"
            >
              Get started{" "}
              <ArrowUpRight size={16} className="hidden shrink-0 sm:block" />
            </Link>
            <div className="hidden sm:block">
              <LandingThemeToggle />
            </div>
          </div>
        </header>

        <section className="landing-hero px-6 pt-16 pb-8 sm:px-10 sm:pt-20 lg:px-12 lg:pt-24 xl:px-16">
          <div className="flex max-w-5xl flex-col items-start">
            <span className={`${eyebrow} text-landing-purple`}>
              A place to make things together
            </span>
            <h1 className="mt-5 max-w-4xl text-balance text-[clamp(3.5rem,7vw,6.5rem)] leading-[.98] font-medium tracking-[-.065em]">
              Good work happens together.
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-landing-ink/70 sm:text-lg">
              Bring your projects, tasks, and people together in one clear,
              collaborative workspace.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/signup" className={primaryButton}>
                Get started <ArrowUpRight size={18} />
              </Link>
              <a
                href="#features"
                className="inline-flex min-h-12 items-center gap-3 rounded-md border border-landing-ink/30 px-5 text-sm font-semibold transition-colors hover:border-landing-purple hover:text-landing-purple!"
              >
                Explore Coop <ArrowDown size={17} />
              </a>
            </div>
          </div>
          <div className="mt-14 sm:mt-20">
            <ProjectPreview />
          </div>
        </section>

        <div className="flex flex-col gap-8 border-b border-landing-ink/15 bg-landing-surface px-6 py-10 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-12 xl:px-16">
          <p className="max-w-142.5 text-lg leading-relaxed font-medium tracking-[-.02em] sm:text-xl">
            There&apos;s a lot between “what if?” and “we did it.”{" "}
            <span className="text-landing-ink/55">
              Coop brings your projects, tasks, and people together.
            </span>
          </p>
          <div className="flex flex-wrap gap-x-10 gap-y-4 text-xs font-semibold tracking-widest">
            <span className="flex items-center gap-2">
              <span className="size-2.5 bg-landing-purple" /> PROJECTS
            </span>
            <span className="flex items-center gap-2">
              <span className="size-2.5 bg-landing-lavender" /> TASKS
            </span>
            <span className="flex items-center gap-2">
              <span className="size-2.5 bg-landing-ink" /> PEOPLE
            </span>
          </div>
        </div>

        <section
          id="features"
          className="px-6 py-20 sm:px-10 lg:px-12 lg:py-28 xl:px-16"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className={`${eyebrow} text-landing-purple`}>The good stuff</p>
              <h2 className="mt-4 text-[clamp(2.6rem,5vw,4.8rem)] leading-[.98] font-semibold tracking-[-.065em]">
                Less getting organized.
                <br />
                More making things.
              </h2>
            </div>
            <p className="max-w-72.5 text-base leading-relaxed text-landing-ink/65">
              A little structure goes a long way when you&apos;re building
              something with others.
            </p>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {features.map((feature, i) => (
              <article
                key={feature.tag}
                className="overflow-hidden rounded-lg border border-landing-ink/15 bg-landing-paper"
              >
                <FeatureVisual index={i} />
                <div className="flex flex-col gap-3 p-6 sm:p-7">
                  <span className={`${eyebrow} text-landing-purple`}>
                    {feature.tag}
                  </span>
                  <h3 className="text-2xl font-semibold tracking-tighter">
                    {feature.title}
                  </h3>
                  <p className="max-w-75 text-sm leading-relaxed text-landing-ink/65">
                    {feature.copy}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid bg-landing-surface lg:grid-cols-2">
          <div className="flex flex-col items-start justify-center px-6 py-20 sm:px-10 lg:px-12 xl:px-16">
            <p className={`${eyebrow} text-landing-purple`}>
              A home for the whole picture
            </p>
            <h2 className="mt-5 text-[clamp(2.8rem,5vw,5rem)] leading-[.98] font-semibold tracking-[-.065em]">
              One project.
              <br />
              <span className="text-landing-ink/45">All the moving parts.</span>
            </h2>
            <p className="mt-7 max-w-105 text-base leading-relaxed text-landing-ink/65">
              From the first rough idea to the next task on your list, keep the
              work connected to the people doing it.
            </p>
            <Link href="/signup" className={`${primaryButton} mt-8`}>
              Make your space <ArrowUpRight size={18} />
            </Link>
          </div>
          <div
            className="workspace-visual flex min-h-85 items-center justify-center p-6 sm:min-h-117.5 sm:p-12"
            aria-hidden="true"
          >
            <div className="w-full max-w-md overflow-hidden rounded-lg border border-landing-ink/10 bg-landing-paper text-landing-ink shadow-2xl">
              <div className="flex items-center justify-between border-b border-landing-ink/10 px-5 py-4 text-xs font-semibold">
                <span>Project workspace</span>
                <span className="text-landing-purple">•••</span>
              </div>
              <div className="p-6">
                <p className="text-xs text-landing-ink/55">YOUR PROJECT</p>
                <p className="mt-2 text-2xl font-semibold tracking-tight">
                  The next big thing
                </p>
                <p className="mt-2 text-sm text-landing-ink/60">
                  Everything in its right place.
                </p>
                <div className="mt-7 grid grid-cols-2 gap-3">
                  <div className="rounded-md bg-landing-surface p-4">
                    <p className="text-xs text-landing-ink/60">Tasks</p>
                    <p className="mt-2 text-lg font-semibold">In motion</p>
                  </div>
                  <div className="rounded-md bg-landing-surface p-4">
                    <p className="text-xs text-landing-ink/60">Team</p>
                    <p className="mt-2 text-lg font-semibold">Together</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="how-it-works"
          className="px-6 py-20 sm:px-10 lg:px-12 lg:py-28 xl:px-16"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className={`${eyebrow} text-landing-purple`}>
                Simple by design
              </p>
              <h2 className="mt-4 text-[clamp(2.6rem,5vw,4.8rem)] leading-[.98] font-semibold tracking-[-.065em]">
                From idea to in motion.
              </h2>
            </div>
            <p className="max-w-72.5 text-base leading-relaxed text-landing-ink/65">
              A good project starts somewhere. Here&apos;s a place to begin.
            </p>
          </div>
          <div className="mt-14 border-t border-landing-ink/20">
            {steps.map((step) => (
              <div
                key={step.number}
                className="grid grid-cols-[3rem_1fr_auto] items-start gap-4 border-b border-landing-ink/20 py-6 md:grid-cols-[4rem_1fr_1fr_auto] md:items-center"
              >
                <span className="font-mono text-sm text-landing-purple">
                  {step.number}
                </span>
                <h3 className="text-lg font-semibold tracking-[-.03em]">
                  {step.title}
                </h3>
                <p className="col-start-2 text-sm leading-relaxed text-landing-ink/65 md:col-auto">
                  {step.copy}
                </p>
                <ArrowUpRight
                  className="col-start-3 row-start-1 text-landing-purple md:col-auto md:row-auto"
                  size={20}
                />
              </div>
            ))}
          </div>
          <Link href="/signup" className={`${primaryButton} mt-8`}>
            Start a project <ArrowRight size={18} />
          </Link>
        </section>

        <section
          id="questions"
          className="grid gap-10 bg-landing-surface px-6 py-20 sm:px-10 lg:grid-cols-2 lg:gap-20 lg:px-12 lg:py-28 xl:px-16"
        >
          <div>
            <p className={`${eyebrow} text-landing-purple`}>Good to know</p>
            <h2 className="mt-4 text-[clamp(2.6rem,5vw,4.8rem)] leading-[.98] font-semibold tracking-[-.065em]">
              A few things
              <br />
              you might ask.
            </h2>
          </div>
          <div className="border-t border-landing-ink/20 [&_details]:border-b [&_details]:border-landing-ink/20 [&_details[open]_summary_svg]:rotate-45 [&_p]:max-w-xl [&_p]:pb-6 [&_p]:text-sm [&_p]:leading-relaxed [&_p]:text-landing-ink/65 [&_summary]:flex [&_summary]:cursor-pointer [&_summary]:list-none [&_summary]:items-center [&_summary]:justify-between [&_summary]:gap-4 [&_summary]:py-6 [&_summary]:font-semibold [&_summary::-webkit-details-marker]:hidden">
            <details>
              <summary>
                What is Coop for?
                <Plus size={20} />
              </summary>
              <p>
                Coop is a focused workspace for managing projects and tasks with
                the people you collaborate with.
              </p>
            </details>
            <details>
              <summary>
                Can I work with other people?
                <Plus size={20} />
              </summary>
              <p>
                Yes. Coop brings collaborators into projects so the work and the
                people behind it stay connected.
              </p>
            </details>
            <details>
              <summary>
                Where do I start?
                <Plus size={20} />
              </summary>
              <p>
                Create an account, set up a project, and start bringing your
                work together.
              </p>
            </details>
          </div>
        </section>

        <section className="flex flex-col items-start justify-between gap-8 bg-landing-purple px-6 py-16 text-landing-paper sm:px-10 lg:flex-row lg:items-end lg:px-12 lg:py-20 xl:px-16">
          <div>
            <p className={eyebrow}>Good ideas need good company</p>
            <h2 className="mt-5 text-[clamp(3rem,6vw,6rem)] leading-[.95] font-semibold tracking-[-.07em]">
              Let&apos;s make
              <br />
              something together.
            </h2>
          </div>
          <Link
            href="/signup"
            className="inline-flex items-center gap-10 rounded-md bg-landing-paper px-5 py-4 text-sm font-semibold text-landing-ink! transition-opacity hover:opacity-80"
          >
            Get started <ArrowUpRight size={18} />
          </Link>
        </section>
        <footer className="flex flex-wrap items-center justify-between gap-8 px-6 py-8 sm:px-10 lg:px-12 xl:px-16">
          <Brand />
          <p className="text-sm text-landing-ink/60">A little more together.</p>
          <div className="flex gap-7 text-sm font-semibold">
            <Link href="/login" className="hover:text-landing-purple!">
              Log in
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 hover:text-landing-purple!"
            >
              Get started <ArrowUpRight size={16} />
            </Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
