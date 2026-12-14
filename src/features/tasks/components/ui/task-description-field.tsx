import { Field } from "@/shared/components/ui/field";
import { Label } from "@/shared/components/ui/label";
import { Textarea } from "@/shared/components/ui/textarea";
import { useFormContext } from "react-hook-form";

export function TaskDescriptionField() {
  const { register } = useFormContext();

  return (
    <Field className="gap-4">
      <Label htmlFor="description" className="text-sm font-medium">
        Description
      </Label>
      <Textarea
        id="description"
        {...register("description")}
        className="min-h-24 text-sm leading-relaxed text-muted-foreground focus-visible:text-foreground border-none"
        placeholder="Describe your task..."
      />
    </Field>
  );
}
