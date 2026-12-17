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
} from "@/features/tasks/components/ui";
import { Button } from "@/shared/components/ui/button";
import { DrawerFooter, DrawerTitle } from "@/shared/components/ui/drawer";
import type { Task } from "./task-meta";

type TaskFormValues = {
  title: string;
  description: string | null;
  priority: string;
  status: string;
  assignee: string | null;
  due_date: string | null; // YYYY-MM-DD
};

// The API returns a timestamp; the due date field expects YYYY-MM-DD (local)
function toDateString(value: string | null) {
  if (!value) return null;
  const date = new Date(value);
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
      priority: task.priority,
      status: task.status,
      assignee: task.assignee,
      due_date: toDateString(task.due_date),
    },
    mode: "onChange",
  });

  const {
    handleSubmit,
    formState: { dirtyFields, isDirty, isValid },
  } = form;

  const onSubmit: SubmitHandler<TaskFormValues> = (values) => {
    const all = {
      title: values.title.trim(),
      description: values.description?.trim() || null,
      priority: values.priority,
      status: values.status,
      assignee: values.assignee || null,
      due_date: values.due_date || null,
    };

    // Send only what changed
    const changes = Object.fromEntries(
      Object.entries(all).filter(
        ([key]) => dirtyFields[key as keyof TaskFormValues],
      ),
    );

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
          <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-5 py-4">
            <TaskTitleField />
            <TaskDescriptionField />
            <section
              className="mt-2 flex flex-col gap-4"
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
                <TaskAssigneeField />
              </div>
            </section>
          </div>

          <DrawerFooter className="flex-row border-t p-5 *:grow *:rounded-md">
            <Button
              type="submit"
              disabled={!isDirty || !isValid || updateTask.isPending}
            >
              {updateTask.isPending ? "Saving…" : "Save changes"}
            </Button>
            <Button type="button" variant="secondary" onClick={onDone}>
              Cancel
            </Button>
          </DrawerFooter>
        </form>
      </FormProvider>
    </>
  );
}
