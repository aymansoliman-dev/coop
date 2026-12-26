"use client";

import { useEffect, useRef } from "react";
import { useProjectPageStore } from "@/features/projects/stores/project-page-store";
import { useParams } from "next/navigation";
import { SettingsIcon } from "lucide-react";
import { useProject } from "@/features/projects/hooks/use-project";
import {
  Tabs,
  TabsContent,
  TabsIndicator,
  TabsList,
  TabsTrigger,
} from "@/shared/components/ui/tabs";
import ProjectOverview from "@/features/projects/components/project-overview";
import ProjectSettings from "@/features/projects/components/project-settings";
import { HomeIcon } from "lucide-react";
import { EmptyPage } from "@/shared/components/empty-page";
import { getSelectionForeground } from "@/shared/lib/utils";
import { KBD } from "@/shared/components/kbd";

export default function Project() {
  const { projectId } = useParams();
  const { data: project, isPending, isError } = useProject("always");
  const tab = useProjectPageStore((s) => s.tab);
  const setTab = useProjectPageStore((s) => s.setTab);
  useEffect(() => () => useProjectPageStore.getState().reset(), []);
  const settingsTabRef = useRef<HTMLButtonElement>(null);

  if (isPending) return null;
  if (isError && !project)
    return (
      <div className="flex h-full w-full items-center justify-center">
        <EmptyPage />
      </div>
    );
  if (!project || !projectId) return null;

  const selectionForeground = getSelectionForeground(project.theme);

  return (
    <div
      className="relative h-full min-h-0 min-w-0 selection:bg-(--theme) selection:text-(--project-selection-foreground)!"
      style={
        {
          "--theme": project.theme,
          "--project-selection-foreground": selectionForeground,
        } as React.CSSProperties
      }
    >
      {project.is_owner ? (
        <Tabs
          value={tab}
          onValueChange={setTab}
          className="grid h-full min-h-0 w-full grid-rows-[auto_minmax(0,1fr)]"
        >
          <TabsList className="select-none *:border-none">
            <TabsIndicator />
            <TabsTrigger value="overview">
              <HomeIcon />
              Overview
            </TabsTrigger>
            <TabsTrigger value="settings" ref={settingsTabRef}>
              <SettingsIcon />
              Settings
              <KBD
                action={() => settingsTabRef.current?.click()}
                enabled={!!projectId}
                className="hidden md:flex"
              >
                Ctrl + Shift + ,
              </KBD>
            </TabsTrigger>
          </TabsList>

          <TabsContent
            value="overview"
            className="min-h-0 overflow-y-auto animate-in fade-in-0 duration-200 data-[activation-direction=right]:slide-in-from-right-3 data-[activation-direction=left]:slide-in-from-left-3 motion-reduce:animate-none"
          >
            <ProjectOverview />
          </TabsContent>

          <TabsContent
            value="settings"
            className="min-h-0 overflow-hidden animate-in fade-in-0 duration-200 data-[activation-direction=right]:slide-in-from-right-3 data-[activation-direction=left]:slide-in-from-left-3 motion-reduce:animate-none"
          >
            <ProjectSettings />
          </TabsContent>
        </Tabs>
      ) : (
        <ProjectOverview />
      )}
    </div>
  );
}
