import { ImageIcon } from "lucide-react";
import { DataEmptyState } from "@/shared/components/data-empty-state";

export default function AssetsSettings() {
  return (
    <section
      className="rounded-2xl border bg-card p-5 sm:p-6"
      aria-labelledby="assets-settings-heading"
    >
      <div className="mb-5 border-b pb-5">
        <h4
          id="assets-settings-heading"
          className="text-lg font-semibold tracking-tight"
        >
          Assets
        </h4>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          Project files and visual resources.
        </p>
      </div>
      <DataEmptyState
        icon={ImageIcon}
        title="No assets to show"
        description="Project assets will be listed here when they are available."
        className="min-h-56 bg-background"
      />
    </section>
  );
}
