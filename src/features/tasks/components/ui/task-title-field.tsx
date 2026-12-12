import { Field } from "@/shared/components/ui/field";
import { Label } from "@/shared/components/ui/label";
import { Input } from "@/shared/components/ui/input";
import { useFormContext } from "react-hook-form";

export function TaskTitleField() {
  const { register, formState: { errors } } = useFormContext();

  return (
    <Field className="rounded-xl border border-ring/20 bg-accent p-5 text-accent-foreground sm:p-6">
      <Label htmlFor="title" className="sr-only">Task title</Label>
      <Input
        id="title"
        {...register("title", { required: true, validate: (value: string) => !!value.trim() })}
        aria-required="true"
        aria-invalid={!!errors.title}
        aria-describedby={errors.title ? "task-title-error" : undefined}
        className="h-auto border-0 bg-transparent p-0 text-lg leading-tight font-semibold tracking-tight shadow-none placeholder:text-accent-foreground/60 focus-visible:ring-0 sm:text-xl dark:bg-transparent"
        placeholder="Enter task title"
      />
      {errors.title && <p id="task-title-error" role="alert" className="text-sm text-destructive">Enter a task title.</p>}
    </Field>
  );
}
