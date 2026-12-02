"use client";

import { useProject } from "@/features/projects/hooks/use-project";

const dashboardColor = "rgb(12, 108, 252)";

export function WorkspaceBall() {
  const theme = useProject().data?.theme;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-0 -top-64 z-0 aspect-square w-4xl rounded-full opacity-20 blur-[720rem] transition-[background-color] duration-500"
      style={{ backgroundColor: theme ?? dashboardColor }}
    />
  );
}
