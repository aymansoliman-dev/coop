"use client";

import { useParams } from "next/navigation";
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
import { HomeIcon } from "@/assets/icons";
import { EmptyPage } from "@/shared/components/empty-page";
import { getSelectionForeground } from "@/shared/lib/utils";
import { BoltIcon } from "lucide-react";
import { KBD } from "@/shared/components/kbd";
import { useRef } from "react";

export default function Project() {
  const { projectId } = useParams();
  const { data: project = {}, isError } = useProject();
  const settingsTabRef = useRef<HTMLButtonElement>(null);

  if (isError)
    return (
      <div className="w-full h-full flex justify-center items-center">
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
        <Tabs className="h-full min-h-0 w-full block">
          <TabsList className="select-none *:border-none">
            <TabsIndicator />

            <TabsTrigger value="overview">
              <HomeIcon />
              Overview
            </TabsTrigger>
            <TabsTrigger value="settings" ref={settingsTabRef}>
              <BoltIcon />
              Settings
              <KBD
                action={() => settingsTabRef.current?.click()}
                enabled={!!projectId}
              >
                Ctrl + Shift + ,
              </KBD>
            </TabsTrigger>
            {/*<TabsTrigger value="analytics">Analytics</TabsTrigger>*/}
          </TabsList>

          <TabsContent
            value="overview"
            key="overview"
            className="min-h-0 animate-in fade-in-0 duration-200 data-[activation-direction=right]:slide-in-from-right-3 data-[activation-direction=left]:slide-in-from-left-3 motion-reduce:animate-none"
          >
            <ProjectOverview />
          </TabsContent>

          <TabsContent
            value="settings"
            key="settings"
            className="min-h-0 animate-in fade-in-0 duration-200 data-[activation-direction=right]:slide-in-from-right-3 data-[activation-direction=left]:slide-in-from-left-3 motion-reduce:animate-none"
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
