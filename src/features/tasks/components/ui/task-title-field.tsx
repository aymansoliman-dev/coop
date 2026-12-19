import { Field } from "@/shared/components/ui/field";
import { Label } from "@/shared/components/ui/label";
import { Textarea } from "@/shared/components/ui/textarea";
import { useLayoutEffect, useRef } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import type { TaskFormValues } from "@/features/tasks/types";

export function TaskTitleField() {
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext<TaskFormValues>();
  const title = useWatch({ control, name: "title" });
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const { ref: registerRef, ...titleRegistration } = register("title", {
    required: true,
    validate: (value: string) => !!value.trim(),
  });

  useLayoutEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.style.height = "auto";
    textarea.style.height = `${textarea.scrollHeight + textarea.offsetHeight - textarea.clientHeight}px`;
  }, [title]);

  return (
    <div className="flex flex-col gap-2">
      <Field className="rounded-xl bg-accent p-4 text-accent-foreground">
        <Label htmlFor="title" className="sr-only">
          Task title
        </Label>
        <Textarea
          id="title"
          {...titleRegistration}
          ref={(element) => {
            registerRef(element);
            textareaRef.current = element;
          }}
          rows={1}
          wrap="soft"
          aria-required="true"
          aria-invalid={!!errors.title}
          aria-describedby={errors.title ? "task-title-error" : undefined}
          className="min-h-0 text-foreground! bg-transparent! resize-none overflow-hidden whitespace-pre-wrap wrap-break-word border-0 p-2 text-lg! leading-tight font-semibold tracking-tight shadow-none placeholder:text-accent-foreground/60 focus-visible:ring-0 dark:bg-transparent!"
          placeholder="Enter task title"
        />
      </Field>
      <span className="empty:hidden">
        {errors.title && (
          <p
            id="task-title-error"
            role="alert"
            className="text-sm text-destructive"
          >
            Enter a task title.
          </p>
        )}
      </span>
    </div>
  );
}
