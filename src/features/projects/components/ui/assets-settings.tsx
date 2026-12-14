import { ImageIcon } from "lucide-react";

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
      <div className="flex flex-col items-center justify-center rounded-md border border-dashed bg-background px-5 py-10 text-center">
        <span className="flex size-10 items-center justify-center rounded-full border bg-muted/50 text-muted-foreground">
          <ImageIcon aria-hidden="true" className="size-5" />
        </span>
        <p className="mt-3 text-sm font-medium">No assets to show</p>
        <p className="mt-1 max-w-sm text-sm leading-relaxed text-muted-foreground">
          Project assets will be listed here when they are available.
        </p>
      </div>
    </section>
  );
}
