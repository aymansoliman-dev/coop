"use client";

import { CollaboratorIcon } from "@/assets/icons/role-icon";
import { useDefaultTheme } from "@/shared/hooks/use-default-theme";

export default function TeamPage() {
  useDefaultTheme();

  return (
    <div className="relative z-20 flex flex-col gap-4 pt-6 pb-8 px-4 lg:px-8">
      <div className="flex gap-3 items-center">
        <CollaboratorIcon size={20} />
        <h2 className="text-xl">Team</h2>
      </div>
    </div>
  );
}
