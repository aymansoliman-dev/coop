import GeneralSettings from "@/features/projects/components/ui/general-settings";
import TechStackSettings from "@/features/projects/components/ui/tech-stack-settings";
import CollaboratorsSettings from "@/features/projects/components/ui/collaborators-settings";
import DangerZoneSettings from "@/features/projects/components/ui/danger-zone-settings";
import AssetsSettings from "@/features/projects/components/ui/assets-settings";
import { useState } from "react";
import {
  ScrollSpy,
  ScrollSpyLink,
  ScrollSpyNav,
  ScrollSpySection,
  ScrollSpyViewport,
} from "@/shared/components/ui/scroll-spy";
import { SettingsIcon } from "lucide-react";

const navigationItems = [
  { href: "general", label: "General" },
  { href: "tech-stack", label: "Tech stack" },
  { href: "project-collaborators", label: "Collaborators" },
  { href: "assets", label: "Assets" },
  { href: "danger-zone", label: "Danger zone" },
];

export default function ProjectSettings() {
  const [scrollContainer, setScrollContainer] = useState<HTMLDivElement | null>(
    null,
  );

  return (
    <div className="grid h-full min-h-0 min-w-0 grid-rows-[auto_minmax(0,1fr)] bg-background">
      <header className="flex items-start gap-4 border-b px-4 py-5 sm:px-6 sm:py-6">
        <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl border bg-muted/50 text-muted-foreground">
          <SettingsIcon aria-hidden="true" className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Workspace
          </p>
          <h3 className="mt-1 text-2xl font-semibold tracking-tight text-balance">
            Project settings
          </h3>
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Manage how this project looks, who can work on it, and what it is
            built with.
          </p>
        </div>
      </header>

      <ScrollSpy
        offset={28}
        scrollContainer={scrollContainer}
        className="grid h-full min-h-0 w-full min-w-0 grid-rows-[auto_minmax(0,1fr)] md:grid-cols-[13rem_minmax(0,1fr)] md:grid-rows-[minmax(0,1fr)]"
      >
        <ScrollSpyNav
          aria-label="Project settings sections"
          className="no-scrollbar flex min-w-0 flex-row gap-1 overflow-x-auto border-b bg-muted/20 px-3 py-2 md:flex-col md:gap-1.5 md:overflow-x-visible md:overflow-y-auto md:border-b-0 md:border-r md:px-4 md:py-5"
        >
          <p className="hidden px-3 pb-2 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground md:block">
            Sections
          </p>
          {navigationItems.map(({ href, label }, index) => (
            <ScrollSpyLink
              key={href}
              value={href}
              className="grow-0 whitespace-nowrap rounded-lg border-b-2 border-transparent px-3 py-2 text-sm font-medium transition-colors hover:bg-background/70 data-[state=active]:border-primary data-[state=active]:bg-background data-[state=active]:text-foreground md:border-b-0 md:border-l-2 md:data-[state=active]:border-l-primary"
            >
              <span className="mr-2 hidden text-xs tabular-nums text-muted-foreground/70 md:inline">
                {String(index + 1).padStart(2, "0")}
              </span>
              {label}
            </ScrollSpyLink>
          ))}
        </ScrollSpyNav>

        <ScrollSpyViewport
          ref={setScrollContainer}
          className="no-scrollbar min-h-0 space-y-4 overflow-y-auto p-4 scroll-fade-y scrollbar-gutter-stable sm:p-6 lg:p-8"
        >
          <ScrollSpySection value="general" className="scroll-mt-5 rounded-xl border bg-card p-5 shadow-sm sm:p-6 [&_h4]:text-base [&_h4]:font-semibold [&_h4]:tracking-tight">
            <GeneralSettings />
          </ScrollSpySection>

          <ScrollSpySection value="tech-stack" className="scroll-mt-5 rounded-xl border bg-card p-5 shadow-sm sm:p-6 [&_h4]:text-base [&_h4]:font-semibold [&_h4]:tracking-tight">
            <TechStackSettings />
          </ScrollSpySection>

          <ScrollSpySection value="project-collaborators" className="scroll-mt-5 rounded-xl border bg-card p-5 shadow-sm sm:p-6 [&_h4]:text-base [&_h4]:font-semibold [&_h4]:tracking-tight">
            <CollaboratorsSettings />
          </ScrollSpySection>

          <ScrollSpySection value="assets" className="scroll-mt-5 rounded-xl border bg-card p-5 shadow-sm sm:p-6 [&_h4]:text-base [&_h4]:font-semibold [&_h4]:tracking-tight">
            <AssetsSettings />
          </ScrollSpySection>

          <ScrollSpySection value="danger-zone" className="scroll-mt-5 rounded-xl border border-destructive/30 bg-card p-5 shadow-sm sm:p-6 [&_h4]:text-base [&_h4]:font-semibold [&_h4]:tracking-tight [&_h4]:text-destructive">
            <DangerZoneSettings />
          </ScrollSpySection>
        </ScrollSpyViewport>
      </ScrollSpy>
    </div>
  );
}
