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
  "inline-flex items-center justify-between gap-8 bg-landing-ink px-5 py-4 text-sm font-semibold !text-landing-paper transition-colors hover:bg-landing-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-landing-blue";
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
        className="size-7 shrink-0 sm:size-[34px]"
      />
      <span
        className={`text-[1.4rem] leading-none font-bold tracking-[-.075em] sm:text-[1.7rem] ${inverse ? "!text-landing-paper" : "!text-landing-ink"}`}
      >
        coop.
      </span>
    </Link>
  );
}

function ProjectPreview() {
  return (
    <div className="relative flex min-h-[390px] items-center justify-center overflow-hidden bg-landing-blue p-6 text-landing-ink sm:min-h-[480px] sm:p-10 lg:min-h-[570px]">
      <div
        className="absolute -top-16 -right-12 size-64 bg-landing-cyan sm:size-80"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-20 -left-16 size-56 border-[48px] border-landing-cyan sm:size-72 sm:border-[64px]"
        aria-hidden="true"
      />
      <div className="relative w-full max-w-[430px] bg-landing-paper p-5 shadow-[12px_12px_0_0_rgba(23,33,39,0.2)] sm:p-7">
        <div className="flex items-center justify-between border-b border-landing-ink/15 pb-4 text-xs font-medium text-landing-ink/60">
          <span>YOUR WORKSPACE</span>
          <span>•••</span>
        </div>
        <div className="flex items-start justify-between gap-4 pt-7">
          <div>
            <p className="text-xs font-semibold tracking-wider text-landing-blue">
              PROJECT OVERVIEW
            </p>
            <h3 className="mt-3 text-2xl leading-tight font-semibold tracking-[-.04em] sm:text-3xl">
              Something good
              <br />
              is brewing.
            </h3>
          </div>
          <Image
            src="/coop.svg"
            alt=""
            width={52}
            height={52}
            className="size-12 sm:size-14"
          />
        </div>
        <div className="mt-8 flex items-center justify-between border-b border-landing-ink/15 pb-4">
          <span className="text-xs font-medium text-landing-ink/60">
            COLLABORATORS
          </span>
          <div
            className="flex [&_span+span]:-ml-2"
            aria-label="Three collaborators"
          >
            {["A", "J", "M"].map((initial, i) => (
              <span
                key={initial}
                className={`flex size-8 items-center justify-center rounded-full border-2 border-landing-paper text-xs font-bold ${i === 1 ? "bg-landing-cyan text-landing-on-cyan" : "bg-landing-blue text-landing-paper"}`}
              >
                {initial}
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between pt-5 pb-3 text-xs font-semibold tracking-wider">
          <span>THE TO-DO LIST</span>
          <Plus size={16} />
        </div>
        <div className="flex items-center gap-3 border-t border-landing-ink/10 py-3 text-sm">
          <span className="flex size-5 items-center justify-center bg-landing-blue text-landing-paper">
            <Check size={14} />
          </span>
          <span>Bring the idea to life</span>
          <span className="ml-auto text-xs text-landing-ink/60">DONE</span>
        </div>
        <div className="flex items-center gap-3 border-t border-landing-ink/10 py-3 text-sm">
          <span className="size-5 border border-landing-ink/30" />
          <span>Make the next thing happen</span>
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
            className="hidden items-center gap-9 text-sm font-medium lg:flex [&_a:hover]:!text-landing-blue"
          >
            <a href="#features">The idea</a>
            <a href="#how-it-works">How it works</a>
            <a href="#questions">Questions</a>
          </nav>
          <div className="flex shrink-0 items-center justify-end gap-3 text-sm font-semibold sm:gap-5">
            <Link
              href="/login"
              className="inline-flex min-h-11 items-center whitespace-nowrap hover:!text-landing-blue"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap bg-landing-blue px-3 py-3 !text-landing-paper transition-colors hover:bg-landing-ink sm:gap-3 sm:px-4"
            >
              Get started{" "}
              <ArrowUpRight size={16} className="hidden shrink-0 sm:block" />
            </Link>
            <div className="hidden sm:block">
              <LandingThemeToggle />
            </div>
          </div>
        </header>

        <section className="grid lg:grid-cols-2">
          <div className="flex min-h-[510px] flex-col items-start justify-center px-6 py-16 sm:px-10 lg:min-h-[620px] lg:px-12 xl:px-16">
            <div className="flex items-center gap-3">
              <span className="size-3 bg-landing-cyan" />
              <span className={eyebrow}>A place to make things together</span>
            </div>
            <h1 className="mt-8 max-w-[680px] text-[clamp(3.8rem,8vw,7.5rem)] leading-[.91] font-semibold tracking-[-.075em]">
              Good work
              <br />
              happens <span className="text-landing-blue">together.</span>
            </h1>
            <p className="mt-7 max-w-[400px] text-base leading-relaxed text-landing-ink/70 sm:text-lg">
              For the projects you care about and the people you make them with.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-7">
              <Link href="/signup" className={primaryButton}>
                Get started <ArrowUpRight size={18} />
              </Link>
              <a
                href="#features"
                className="inline-flex items-center gap-3 text-sm font-semibold hover:!text-landing-blue"
              >
                Explore Coop <ArrowDown size={17} />
              </a>
            </div>
          </div>
          <ProjectPreview />
        </section>

        <div className="flex flex-col gap-8 border-b border-landing-ink/15 bg-landing-surface px-6 py-10 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-12 xl:px-16">
          <p className="max-w-[570px] text-lg leading-relaxed font-medium tracking-[-.02em] sm:text-xl">
            There&apos;s a lot between “what if?” and “we did it.”{" "}
            <span className="text-landing-ink/55">
              Coop brings your projects, tasks, and people together.
            </span>
          </p>
          <div className="flex flex-wrap gap-x-10 gap-y-4 text-xs font-semibold tracking-[.1em]">
            <span className="flex items-center gap-2">
              <span className="size-2.5 bg-landing-blue" /> PROJECTS
            </span>
            <span className="flex items-center gap-2">
              <span className="size-2.5 bg-landing-cyan" /> TASKS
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
              <p className={`${eyebrow} text-landing-blue`}>The good stuff</p>
              <h2 className="mt-4 text-[clamp(2.6rem,5vw,4.8rem)] leading-[.98] font-semibold tracking-[-.065em]">
                Less getting organized.
                <br />
                More making things.
              </h2>
            </div>
            <p className="max-w-[290px] text-base leading-relaxed text-landing-ink/65">
              A little structure goes a long way when you&apos;re building
              something with others.
            </p>
          </div>
          <div className="mt-14 grid gap-px bg-landing-ink/15 border border-landing-ink/15 md:grid-cols-3 md:grid-rows-[auto_auto_1fr]">
            {features.map((feature, i) => (
              <article
                key={feature.tag}
                className="flex min-h-[260px] flex-col bg-landing-paper p-7 sm:p-8 md:row-span-3 md:grid md:grid-rows-subgrid"
              >
                <div className="flex items-center justify-between">
                  <span className={`${eyebrow} text-landing-ink/55`}>
                    {feature.tag}
                  </span>
                  <span
                    className={`size-5 ${i === 1 ? "bg-landing-cyan" : i === 2 ? "bg-landing-ink" : "bg-landing-blue"}`}
                  />
                </div>
                <h3 className="mt-auto pt-16 text-2xl font-semibold tracking-[-.05em] md:mt-0">
                  {feature.title}
                </h3>
                <p className="mt-3 max-w-[300px] text-sm leading-relaxed text-landing-ink/65">
                  {feature.copy}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid bg-landing-surface lg:grid-cols-2">
          <div className="flex flex-col items-start justify-center px-6 py-20 sm:px-10 lg:px-12 xl:px-16">
            <p className={`${eyebrow} text-landing-blue`}>
              A home for the whole picture
            </p>
            <h2 className="mt-5 text-[clamp(2.8rem,5vw,5rem)] leading-[.98] font-semibold tracking-[-.065em]">
              One project.
              <br />
              <span className="text-landing-ink/45">All the moving parts.</span>
            </h2>
            <p className="mt-7 max-w-[420px] text-base leading-relaxed text-landing-ink/65">
              From the first rough idea to the next task on your list, keep the
              work connected to the people doing it.
            </p>
            <Link href="/signup" className={`${primaryButton} mt-8`}>
              Make your space <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="flex min-h-[340px] items-center justify-center bg-landing-paper p-12 text-landing-ink sm:min-h-[470px]">
            <Image
              src="/coop.svg"
              width={360}
              height={360}
              alt=""
              className="w-full max-w-[330px]"
            />
          </div>
        </section>

        <section
          id="how-it-works"
          className="px-6 py-20 sm:px-10 lg:px-12 lg:py-28 xl:px-16"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className={`${eyebrow} text-landing-blue`}>Simple by design</p>
              <h2 className="mt-4 text-[clamp(2.6rem,5vw,4.8rem)] leading-[.98] font-semibold tracking-[-.065em]">
                From idea to in motion.
              </h2>
            </div>
            <p className="max-w-[290px] text-base leading-relaxed text-landing-ink/65">
              A good project starts somewhere. Here&apos;s a place to begin.
            </p>
          </div>
          <div className="mt-14 border-t border-landing-ink/20">
            {steps.map((step) => (
              <div
                key={step.number}
                className="grid grid-cols-[3rem_1fr_auto] items-start gap-4 border-b border-landing-ink/20 py-6 md:grid-cols-[4rem_1fr_1fr_auto] md:items-center"
              >
                <span className="font-mono text-sm text-landing-blue">
                  {step.number}
                </span>
                <h3 className="text-lg font-semibold tracking-[-.03em]">
                  {step.title}
                </h3>
                <p className="col-start-2 text-sm leading-relaxed text-landing-ink/65 md:col-auto">
                  {step.copy}
                </p>
                <ArrowUpRight
                  className="col-start-3 row-start-1 text-landing-blue md:col-auto md:row-auto"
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
            <p className={`${eyebrow} text-landing-blue`}>Good to know</p>
            <h2 className="mt-4 text-[clamp(2.6rem,5vw,4.8rem)] leading-[.98] font-semibold tracking-[-.065em]">
              A few things
              <br />
              you might ask.
            </h2>
          </div>
          <div className="border-t border-landing-ink/20 [&_details]:border-b [&_details]:border-landing-ink/20 [&_details[open]_summary_svg]:rotate-45 [&_p]:max-w-[36rem] [&_p]:pb-6 [&_p]:text-sm [&_p]:leading-relaxed [&_p]:text-landing-ink/65 [&_summary]:flex [&_summary]:cursor-pointer [&_summary]:list-none [&_summary]:items-center [&_summary]:justify-between [&_summary]:gap-4 [&_summary]:py-6 [&_summary]:font-semibold [&_summary::-webkit-details-marker]:hidden">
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

        <section className="flex flex-col items-start justify-between gap-8 bg-landing-blue px-6 py-16 text-landing-paper sm:px-10 lg:flex-row lg:items-end lg:px-12 lg:py-20 xl:px-16">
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
            className="inline-flex items-center gap-10 bg-landing-paper px-5 py-4 text-sm font-semibold !text-landing-ink hover:bg-landing-blue"
          >
            Get started <ArrowUpRight size={18} />
          </Link>
        </section>
        <footer className="flex flex-wrap items-center justify-between gap-8 px-6 py-8 sm:px-10 lg:px-12 xl:px-16">
          <Brand />
          <p className="text-sm text-landing-ink/60">A little more together.</p>
          <div className="flex gap-7 text-sm font-semibold">
            <Link href="/login" className="hover:!text-landing-blue">
              Log in
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 hover:!text-landing-blue"
            >
              Get started <ArrowUpRight size={16} />
            </Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
