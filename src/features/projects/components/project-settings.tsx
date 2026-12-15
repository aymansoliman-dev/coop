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
    <div className="grid h-full min-h-0 min-w-0 grid-rows-[auto_minmax(0,1fr)] bg-background border-t">
      <ScrollSpy
        offset={28}
        scrollContainer={scrollContainer}
        className="grid h-full min-h-0 w-full min-w-0 grid-rows-[auto_minmax(0,1fr)] md:grid-cols-[11rem_minmax(0,1fr)] md:grid-rows-[minmax(0,1fr)]"
      >
        <ScrollSpyNav className="hidden min-h-0 flex-col p-4 md:flex">
          {navigationItems.map(({ href, label }) => (
            <ScrollSpyLink key={href} value={href} className="grow-0">
              {label}
            </ScrollSpyLink>
          ))}
        </ScrollSpyNav>

        <ScrollSpyViewport
          ref={setScrollContainer}
          className="min-h-0 space-y-4 overflow-y-auto p-4 scroll-fade-y scrollbar-gutter-stable sm:p-6 lg:p-8"
        >
          <ScrollSpySection value="general" className="scroll-mt-5">
            <GeneralSettings />
          </ScrollSpySection>

          <ScrollSpySection value="tech-stack" className="scroll-mt-5">
            <TechStackSettings />
          </ScrollSpySection>

          <ScrollSpySection
            value="project-collaborators"
            className="scroll-mt-5"
          >
            <CollaboratorsSettings />
          </ScrollSpySection>

          <ScrollSpySection value="assets" className="scroll-mt-5">
            <AssetsSettings />
          </ScrollSpySection>

          <ScrollSpySection value="danger-zone" className="scroll-mt-5">
            <DangerZoneSettings />
          </ScrollSpySection>
        </ScrollSpyViewport>
      </ScrollSpy>
    </div>
  );
}
