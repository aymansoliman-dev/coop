"use client";

import { useDefaultTheme } from "@/shared/hooks/use-default-theme";
import { ChartAreaInteractive } from "@/shared/components/chart-area-interactive";
import { LayoutDashboardIcon } from "@/assets/icons";

export default function Dashboard() {
  useDefaultTheme();

  return (
    <div className="flex flex-1 flex-col">
      <div className="@container/main flex flex-1 flex-col gap-2 relative">
        <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6 relative z-20">
          <div className="px-4 lg:px-6">
            <div className="flex gap-3 items-center mb-3">
              <LayoutDashboardIcon size={20} />
              <h2 className="text-xl">Dashboard</h2>
            </div>
            <ChartAreaInteractive />
          </div>
        </div>
      </div>
    </div>
  );
}
