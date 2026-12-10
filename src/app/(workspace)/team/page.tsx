"use client";

import { Users2Icon } from "lucide-react";
import { useDefaultTheme } from "@/shared/hooks/use-default-theme";

export default function TeamPage() {
  useDefaultTheme();

  return (
    <div className="relative z-20 flex flex-col gap-4 pt-6 pb-8 px-4 sm:px-5 md:px-6 lg:px-8">
      <div className="flex gap-3 items-center">
        <Users2Icon size={20} />
        <h2 className="text-xl">Team</h2>
      </div>
    </div>
  );
}
