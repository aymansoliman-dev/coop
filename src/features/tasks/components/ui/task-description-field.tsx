import { Field } from "@/shared/components/ui/field";
import { Label } from "@/shared/components/ui/label";
import { Textarea } from "@/shared/components/ui/textarea";
import { useLayoutEffect, useRef } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import type { TaskFormValues } from "@/features/tasks/types";

export function TaskDescriptionField() {
  const { control, register } = useFormContext<TaskFormValues>();
  const description = useWatch({ control, name: "description" });
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const { ref: registerRef, ...descriptionRegistration } =
    register("description");

  useLayoutEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.style.height = "auto";
    textarea.style.height = `${textarea.scrollHeight + textarea.offsetHeight - textarea.clientHeight}px`;
  }, [description]);

  return (
    <Field className="gap-4">
      <Label htmlFor="description" className="text-sm font-medium">
        Description
      </Label>
      <Textarea
        id="description"
        {...descriptionRegistration}
        ref={(element) => {
          registerRef(element);
          textareaRef.current = element;
        }}
        wrap="soft"
        className="min-h-24 min-w-0 resize-none overflow-x-hidden overflow-y-hidden whitespace-pre-wrap wrap-break-words rounded-xl! border-none bg-input/50! p-3! text-sm leading-relaxed text-muted-foreground focus-visible:text-foreground dark:bg-input/50!"
        placeholder="Describe your task..."
      />
    </Field>
  );
}
