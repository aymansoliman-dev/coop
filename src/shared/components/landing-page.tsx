import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";

const features = [
  { title: "Give ideas a home", copy: "Bring the context, the work, and the people behind a project into one place.", tag: "PROJECTS" },
  { title: "Know what comes next", copy: "Keep tasks, priorities, and progress in view without losing sight of the bigger picture.", tag: "TASKS" },
  { title: "Make it together", copy: "Bring collaborators into the work and give everyone a place to contribute.", tag: "PEOPLE" },
];

const steps = [
  { number: "01", title: "Start with a project", copy: "Give your idea a name and a place to grow." },
  { number: "02", title: "Bring your people", copy: "Invite the collaborators who will help make it happen." },
  { number: "03", title: "Make a little progress", copy: "Add tasks, set priorities, and keep moving together." },
];

export function LandingPage() {
  return (
    <main className="landing lp font-sans">
      <div className="lp-shell">
        <header className="lp-header">
          <Link href="/" className="lp-logo" aria-label="Coop home"><span className="lp-logo-mark" aria-hidden="true" /> coop<span className="lp-logo-dot">.</span></Link>
          <nav className="lp-nav" aria-label="Main navigation"><a href="#features">The idea</a><a href="#how-it-works">How it works</a><a href="#questions">Questions</a></nav>
          <div className="lp-header-actions"><Link href="/login">Log in</Link><Link className="lp-header-cta" href="/signup">Get started <ArrowUpRight size={14} /></Link></div>
        </header>
        <section className="lp-hero">
          <div className="lp-hero-copy"><span className="lp-overline"><span className="lp-status-dot" /> A PLACE TO MAKE THINGS TOGETHER</span><h1>Good work<br />happens<br />together<span>.</span></h1><p>For the projects you care about and the people you make them with.</p><div className="lp-actions"><Link href="/signup" className="lp-button">GET STARTED <ArrowUpRight size={15} /></Link><a className="lp-secondary-link" href="#features">EXPLORE COOP <ArrowDown size={15} /></a></div></div>
          <div className="lp-hero-art"><Image src="/coop-halftone.png" alt="" fill priority sizes="(max-width: 760px) 100vw, 50vw" /><span className="lp-art-label">A LITTLE MORE TOGETHER / COOP</span></div>
        </section>
        <div className="lp-summary"><p>There&apos;s a lot between “what if?” and “we did it.” Coop brings your projects, tasks, and people together in one focused workspace.</p><div className="lp-summary-items"><span>PROJECTS <strong>A place for ideas</strong></span><span>TASKS <strong>A way forward</strong></span><span>PEOPLE <strong>Better together</strong></span></div></div>
        <section className="lp-section" id="features"><div className="lp-section-heading"><div><span className="lp-overline">THE GOOD STUFF</span><h2>Less getting organized.<br />More making things.</h2></div><p>A little structure goes a long way when you&apos;re building something with others.</p></div><div className="lp-feature-grid">{features.map((feature) => <article className="lp-feature" key={feature.tag}><div className="lp-feature-top"><span>{feature.tag}</span><ArrowUpRight size={18} /></div><h3>{feature.title}</h3><p>{feature.copy}</p></article>)}</div></section>
        <section className="lp-project-section"><div className="lp-project-copy"><span className="lp-overline">A HOME FOR THE WHOLE PICTURE</span><h2>One project.<br /><span>All the moving parts.</span></h2><p>From the first rough idea to the next task on your list, keep the work connected to the people doing it.</p><Link href="/signup" className="lp-outline-button">MAKE YOUR SPACE <ArrowUpRight size={15} /></Link></div><div className="lp-project-art" aria-label="Example project overview"><div className="lp-window"><div className="lp-window-top"><span>YOUR WORKSPACE / PROJECT</span><span>•••</span></div><div className="lp-window-title"><div className="lp-window-icon">✳</div><div><span>PROJECT OVERVIEW</span><h3>Something good<br />is brewing.</h3></div></div><div className="lp-window-meta"><span>COLLABORATORS</span><div className="lp-avatars"><span>A</span><span>J</span><span>M</span><span>+</span></div></div><div className="lp-window-task-title"><span>THE TO-DO LIST</span><Plus size={15} /></div><div className="lp-window-task"><Check size={14} /> Bring the idea to life <small>DONE</small></div><div className="lp-window-task"><span className="lp-task-circle" /> Make the next thing happen <small>IN PROGRESS</small></div><div className="lp-window-task"><span className="lp-task-circle" /> Do it together <small>TO DO</small></div></div></div></section>
        <section className="lp-section lp-how" id="how-it-works"><div className="lp-section-heading"><div><span className="lp-overline">SIMPLE BY DESIGN</span><h2>From idea to in motion.</h2></div><p>A good project starts somewhere. Here&apos;s a place to begin.</p></div><div className="lp-steps">{steps.map((step) => <div className="lp-step" key={step.number}><span className="lp-step-number">{step.number}</span><h3>{step.title}</h3><p>{step.copy}</p><ArrowUpRight size={17} /></div>)}</div><Link href="/signup" className="lp-button">START A PROJECT <ArrowRight size={15} /></Link></section>
        <section className="lp-section lp-faq" id="questions"><div className="lp-section-heading"><div><span className="lp-overline">GOOD TO KNOW</span><h2>A few things you might ask.</h2></div></div><div className="lp-questions"><details><summary>What is Coop for?<Plus size={18} /></summary><p>Coop is a focused workspace for managing projects and tasks with the people you collaborate with.</p></details><details><summary>Can I work with other people?<Plus size={18} /></summary><p>Yes. Coop brings collaborators into projects so the work and the people behind it stay connected.</p></details><details><summary>Where do I start?<Plus size={18} /></summary><p>Create an account, set up a project, and start bringing your work together.</p></details></div></section>
        <section className="lp-final"><div><span className="lp-overline">GOOD IDEAS NEED GOOD COMPANY</span><h2>Let&apos;s make<br />something<span>.</span></h2><Link href="/signup" className="lp-button">GET STARTED <ArrowUpRight size={15} /></Link></div><div className="lp-final-art"><Image src="/coop-halftone.png" alt="" fill sizes="(max-width: 760px) 100vw, 40vw" /></div></section>
        <footer className="lp-footer"><Link href="/" className="lp-footer-logo">coop.</Link><p>A little more together.</p><div><Link href="/login">Log in</Link><Link href="/signup">Get started <ArrowUpRight size={14} /></Link></div></footer>
      </div>
    </main>
  );
}
