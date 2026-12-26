import type * as React from "react";
import Image from "next/image";
import {
  CalendarDaysIcon,
  CalendarPlusIcon,
  CircleDashedIcon,
  TagIcon,
  PencilIcon,
} from "lucide-react";
import { PriorityIcon } from "@/assets/icons/priority-icon";
import type { Collaborator } from "@/features/collaborations/types";
import { Button } from "@/shared/components/ui/button";
import {
  DrawerClose,
  DrawerDescription,
  DrawerFooter,
  DrawerTitle,
} from "@/shared/components/ui/drawer";
import { CollaboratorAvatar } from "@/features/collaborations/components/collaborator-avatar";
import { formatDate, label, statusConfig, categoryConfig } from "./task-meta";
import type { Task } from "@/features/tasks/types";

function DetailRow({
  icon,
  name,
  value,
}: {
  icon: React.ReactNode;
  name: string;
  value: string;
}) {
  return (
    <div className="flex min-h-14 items-center justify-between gap-4 px-4 py-3">
      <dt className="flex items-center gap-3">
        <span className="flex size-8 items-center justify-center rounded-md bg-secondary">
          {icon}
        </span>
        {value}
      </dt>
      <dd className="text-right font-medium text-muted-foreground">{name}</dd>
    </div>
  );
}

export function TaskDetails({
  task,
  assignee,
  isSelf,
  canEdit,
  editActionLabel = "Edit task",
  statusControl,
  footerContent,
  onEdit,
}: {
  task: Task;
  assignee: Collaborator | null;
  isSelf: boolean;
  canEdit: boolean;
  editActionLabel?: string;
  statusControl?: React.ReactNode;
  footerContent?: React.ReactNode;
  onEdit?: () => void;
}) {
  const status = statusConfig[task.status];

  const StatusIcon = status?.icon ?? CircleDashedIcon;
  const statusColor = status?.color ?? "text-slate-400";

  const category = task.category ? categoryConfig[task.category] : undefined;

  const CategoryIcon = category?.icon ?? TagIcon;
  const categoryColor = category?.color ?? "text-slate-400";
  const hasDetails =
    !!task.priority ||
    !!task.status ||
    !!task.due_date ||
    !!task.category ||
    !!assignee;

  return (
    <>
      <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto p-5 scroll-fade-y">
        <div className="rounded-xl bg-accent p-4 text-accent-foreground">
          <DrawerTitle className="min-w-0 wrap-anywhere text-balance p-2 text-lg leading-tight font-semibold tracking-tight">
            {task.title}
          </DrawerTitle>
        </div>

        {task.description?.trim() && (
          <section className="flex flex-col gap-4">
            <h3 className="text-sm font-medium">Description</h3>
            <DrawerDescription className="min-h-24 min-w-0 wrap-anywhere whitespace-pre-wrap rounded-xl! bg-input/50! p-3! text-sm leading-relaxed">
              {task.description}
            </DrawerDescription>
          </section>
        )}

        {hasDetails && (
          <section className="flex flex-col gap-4">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-sm font-medium">The details</h3>
              <span className="text-sm text-muted-foreground">At a glance</span>
            </div>

            <dl className="divide-y overflow-hidden rounded-xl border bg-card text-card-foreground">
              {task.priority && (
                <DetailRow
                  name="Priority"
                  value={label(task.priority)}
                  icon={
                    <PriorityIcon priority={task.priority} size={16} colored />
                  }
                />
              )}

              {task.status &&
                (statusControl ?? (
                  <DetailRow
                    name="Status"
                    value={label(task.status)}
                    icon={<StatusIcon className={`size-4 ${statusColor}`} />}
                  />
                ))}

              {task.due_date && (
                <DetailRow
                  name="Due date"
                  value={formatDate(task.due_date)}
                  icon={<CalendarDaysIcon className="size-4" />}
                />
              )}

              {task.category && (
                <DetailRow
                  name="Category"
                  value={label(task.category)}
                  icon={<CategoryIcon className={`size-4 ${categoryColor}`} />}
                />
              )}

              {assignee && (
                <div className="flex min-h-14 items-center justify-between gap-4 px-4 py-3">
                  <dt className="flex min-w-0 items-center gap-3">
                    <CollaboratorAvatar
                      collaborator={assignee}
                      className="size-8 shrink-0 rounded-md overflow-hidden"
                    />
                    <span className="truncate">
                      {isSelf ? "You" : assignee.name}
                    </span>
                  </dt>
                  <dd className="font-medium text-muted-foreground">
                    Assignee
                  </dd>
                </div>
              )}
            </dl>
          </section>
        )}

        {task.stack?.length ? (
          <section className="flex flex-col gap-4">
            <h3 className="text-sm font-medium">Stack</h3>
            <div className="flex flex-wrap items-center gap-2 rounded-md bg-card">
              {task.stack.map((name) => (
                <span
                  key={name}
                  title={name}
                  className="flex size-10 items-center justify-center rounded-md bg-secondary"
                >
                  <Image
                    src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-original.svg`}
                    alt={`${name} logo`}
                    width={20}
                    height={20}
                    unoptimized
                  />
                </span>
              ))}
            </div>
          </section>
        ) : null}

        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <CalendarPlusIcon className="size-3" />
          Created {formatDate(task.created_at)}
        </p>
      </div>

      <DrawerFooter className="border-t p-5 sm:p-6 flex-row *:grow">
        {footerContent ?? (
          <>
            {canEdit && (
              <Button className="rounded-lg" onClick={onEdit}>
                <PencilIcon />
                {editActionLabel}
              </Button>
            )}

            <DrawerClose
              render={<Button variant="secondary" className="rounded-lg" />}
            >
              Close details
            </DrawerClose>
          </>
        )}
      </DrawerFooter>
    </>
  );
}
