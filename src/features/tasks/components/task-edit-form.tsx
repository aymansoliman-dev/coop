"use client";

import { FormProvider, useForm, type SubmitHandler } from "react-hook-form";
import { useUpdateTask } from "@/features/tasks/hooks/use-update-task";
import {
  TaskTitleField,
  TaskDescriptionField,
  TaskPriorityField,
  TaskStatusField,
  TaskDueDateField,
  TaskAssigneeField,
  TaskStackField,
  TaskCategoryField,
} from "@/features/tasks/components/ui";
import { Button } from "@/shared/components/ui/button";
import { DrawerFooter, DrawerTitle } from "@/shared/components/ui/drawer";
import type { Task, TaskChanges, TaskFormValues } from "@/features/tasks/types";
import { Spinner } from "@/shared/components/ui/spinner";
import { formatDate } from "./task-meta";
import { CalendarPlusIcon } from "lucide-react";

// The API returns a timestamp; the due date field expects YYYY-MM-DD (local)
function toDateString(value: string | null) {
  if (!value) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function TaskEditForm({
  task,
  onDone,
}: {
  task: Task;
  onDone: () => void;
}) {
  const updateTask = useUpdateTask();

  const form = useForm<TaskFormValues>({
    defaultValues: {
      title: task.title,
      description: task.description ?? "",
      priority: task.priority ?? "medium",
      status: task.status,
      assignee: task.assignee ?? null,
      due_date: toDateString(task.due_date),
      category: task.category,
      stack: task.stack ?? [],
    },
    mode: "onChange",
  });

  const {
    handleSubmit,
    formState: { dirtyFields, isDirty, isValid },
  } = form;

  const onSubmit: SubmitHandler<TaskFormValues> = (values) => {
    const changes: TaskChanges = {};
    if (dirtyFields.title) changes.title = values.title.trim();
    if (dirtyFields.description)
      changes.description = values.description.trim() || null;
    if (dirtyFields.priority) changes.priority = values.priority;
    if (dirtyFields.status) changes.status = values.status;
    if (dirtyFields.assignee) changes.assignee = values.assignee;
    if (dirtyFields.due_date) changes.due_date = values.due_date;
    if (dirtyFields.category) changes.category = values.category;

    const originalStack = task.stack ?? [];
    if (JSON.stringify(values.stack) !== JSON.stringify(originalStack)) {
      changes.stack = values.stack;
    }

    updateTask.mutate({ taskId: task.id, changes }, { onSuccess: onDone });
  };

  return (
    <>
      <DrawerTitle className="sr-only">Edit task</DrawerTitle>
      <FormProvider {...form}>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto p-5 scroll-fade-y">
            <TaskTitleField />
            <TaskDescriptionField />
            <section
              className="flex flex-col gap-4"
              aria-labelledby="edit-task-details-heading"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3
                  id="edit-task-details-heading"
                  className="text-sm font-medium"
                >
                  The details
                </h3>
                <span className="text-sm text-muted-foreground">
                  At a glance
                </span>
              </div>
              <div className="overflow-hidden rounded-xl border bg-card text-card-foreground">
                <TaskPriorityField />
                <TaskStatusField />
                <TaskDueDateField />
                <TaskCategoryField />
                <TaskAssigneeField />
              </div>
            </section>
            <TaskStackField />
            <p className="flex items-center gap-2 text-xs text-muted-foreground">
              <CalendarPlusIcon className="size-3" />
              Created {formatDate(task.created_at)}
            </p>
          </div>

          <DrawerFooter className="flex-row border-t p-5 sm:p-6 *:grow">
            <Button
              type="submit"
              className="rounded-lg"
              disabled={!isDirty || !isValid || updateTask.isPending}
            >
              {updateTask.isPending ? <Spinner /> : <span>Save changes</span>}
            </Button>
            <Button
              type="button"
              variant="secondary"
              className="rounded-lg"
              onClick={onDone}
            >
              Cancel
            </Button>
          </DrawerFooter>
        </form>
      </FormProvider>
    </>
  );
}
