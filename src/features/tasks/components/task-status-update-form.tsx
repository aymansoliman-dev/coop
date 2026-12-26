"use client";

import { FormProvider, useForm } from "react-hook-form";
import { Button } from "@/shared/components/ui/button";
import { Spinner } from "@/shared/components/ui/spinner";
import { TaskDetails } from "@/features/tasks/components/task-details";
import { TaskStatusField } from "@/features/tasks/components/ui/task-status-field";
import { useUpdateTask } from "@/features/tasks/hooks/use-update-task";
import type { Collaborator } from "@/features/collaborations/types";
import type { Task, TaskFormValues } from "@/features/tasks/types";

export function TaskStatusUpdateForm({
  task,
  assignee,
  isSelf,
  onDone,
}: {
  task: Task;
  assignee: Collaborator | null;
  isSelf: boolean;
  onDone: () => void;
}) {
  const updateTask = useUpdateTask();
  const form = useForm<TaskFormValues>({
    defaultValues: { status: task.status },
    mode: "onChange",
  });
  const {
    handleSubmit,
    formState: { isDirty, isValid },
  } = form;

  const onSubmit = handleSubmit(({ status }) => {
    updateTask.mutate(
      { taskId: task.id, changes: { status } },
      { onSuccess: onDone },
    );
  });

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} className="flex min-h-0 flex-1 flex-col">
        <TaskDetails
          task={task}
          assignee={assignee}
          isSelf={isSelf}
          canEdit={false}
          statusControl={<TaskStatusField />}
          footerContent={
            <>
              <Button
                type="submit"
                className="rounded-lg"
                disabled={!isDirty || !isValid || updateTask.isPending}
              >
                {updateTask.isPending ? (
                  <Spinner />
                ) : (
                  <span>Update status</span>
                )}
              </Button>
              <Button
                type="button"
                variant="secondary"
                className="rounded-lg"
                onClick={onDone}
              >
                Cancel
              </Button>
            </>
          }
        />
      </form>
    </FormProvider>
  );
}
