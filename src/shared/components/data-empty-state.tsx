import type { LucideIcon } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/shared/components/ui/empty";

export function DataEmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: {
  icon: LucideIcon;
  title: string;
  description: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <Empty
      className={cn(
        "min-h-64 flex-1 gap-5 rounded-2xl border border-dashed bg-card px-6 py-10",
        className,
      )}
    >
      <EmptyHeader className="max-w-md gap-2.5">
        <EmptyMedia className="size-12 rounded-2xl border border-border bg-accent text-accent-foreground">
          <Icon aria-hidden="true" className="size-5!" strokeWidth={1.5} />
        </EmptyMedia>
        <EmptyTitle className="text-base font-semibold tracking-tight">
          {title}
        </EmptyTitle>
        <EmptyDescription>{description}</EmptyDescription>
      </EmptyHeader>
      {action}
    </Empty>
  );
}
