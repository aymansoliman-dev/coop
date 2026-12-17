"use client";

import { Controller, useForm, type Control } from "react-hook-form";
import { useUpdateTask } from "@/features/tasks/hooks/use-update-task";
import type { Collaborator } from "@/features/collaborations/types";
import { Button } from "@/shared/components/ui/button";
import { DrawerFooter, DrawerTitle } from "@/shared/components/ui/drawer";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { Textarea } from "@/shared/components/ui/textarea";
import {
  CATEGORIES,
  label,
  PRIORITIES,
  STATUSES,
  type Task,
} from "./task-meta";
import { Spinner } from "@/shared/components/ui/spinner";

type FormValues = {
  title: string;
  description: string;
  priority: string;
  status: string;
  category: string;
  due_date: string;
  assignee: string;
};

const NONE = "none";

const toOptions = (values: string[]) =>
  values.map((value) => ({ value, label: label(value) }));

// <input type="date"> needs yyyy-mm-dd in local time
function toDateInput(value: string | null) {
  if (!value) return "";
  const date = new Date(value);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function SelectField({
  control,
  name,
  title,
  options,
}: {
  control: Control<FormValues>;
  name: "priority" | "status" | "category" | "assignee";
  title: string;
  options: { value: string; label: string }[];
}) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <div className="flex flex-col gap-2">
          <Label htmlFor={name}>{title}</Label>
          <Select
            items={options}
            value={field.value}
            onValueChange={(value) => field.onChange(value ?? field.value)}
          >
            <SelectTrigger id={name} className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}
    />
  );
}

export function TaskEditForm({
  task,
  collaborators,
  onDone,
}: {
  task: Task;
  collaborators: Collaborator[];
  onDone: () => void;
}) {
  const updateTask = useUpdateTask();
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, dirtyFields, isDirty },
  } = useForm<FormValues>({
    defaultValues: {
      title: task.title,
      description: task.description ?? "",
      priority: task.priority,
      status: task.status,
      category: task.category ?? NONE,
      due_date: toDateInput(task.due_date),
      assignee: task.assignee ?? NONE,
    },
  });

  function onSubmit(values: FormValues) {
    const all = {
      title: values.title.trim(),
      description: values.description.trim() || null,
      priority: values.priority,
      status: values.status,
      category: values.category === NONE ? null : values.category,
      due_date: values.due_date || null,
      assignee: values.assignee === NONE ? null : values.assignee,
    };

    // Send only what changed
    const changes = Object.fromEntries(
      Object.entries(all).filter(
        ([key]) => dirtyFields[key as keyof FormValues],
      ),
    );

    updateTask.mutate({ taskId: task.id, changes }, { onSuccess: onDone });
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex min-h-0 flex-1 flex-col"
    >
      <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-5 sm:p-6 scroll-fade-y scrollbar-gutter-stable">
        <DrawerTitle className="text-lg font-semibold">Edit task</DrawerTitle>

        <div className="flex flex-col gap-2">
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            aria-invalid={!!errors.title}
            {...register("title", {
              validate: (value) => !!value.trim() || "Title is required",
            })}
          />
          {errors.title && (
            <p className="text-sm text-destructive">{errors.title.message}</p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="description">Description</Label>
          <Textarea id="description" rows={5} {...register("description")} />
        </div>

        <SelectField
          control={control}
          name="priority"
          title="Priority"
          options={toOptions(PRIORITIES)}
        />
        <SelectField
          control={control}
          name="status"
          title="Status"
          options={toOptions(STATUSES)}
        />
        <SelectField
          control={control}
          name="category"
          title="Category"
          options={[
            { value: NONE, label: "No category" },
            ...toOptions(CATEGORIES),
          ]}
        />

        <div className="flex flex-col gap-2">
          <Label htmlFor="due_date">Due date</Label>
          <Input id="due_date" type="date" {...register("due_date")} />
        </div>

        <SelectField
          control={control}
          name="assignee"
          title="Assignee"
          options={[
            { value: NONE, label: "Unassigned" },
            ...collaborators.map((c) => ({ value: c.id, label: c.name })),
          ]}
        />
      </div>

      <DrawerFooter className="border-t p-5 sm:p-6 flex-row *:grow">
        <Button type="submit" disabled={!isDirty || updateTask.isPending}>
          {updateTask.isPending ? <Spinner /> : <span>Save changes</span>}
        </Button>
        <Button type="button" variant="secondary" onClick={onDone}>
          Cancel
        </Button>
      </DrawerFooter>
    </form>
  );
}
