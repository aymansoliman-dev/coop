import { Field } from "@/shared/components/ui/field";
import { Label } from "@/shared/components/ui/label";
import { Textarea } from "@/shared/components/ui/textarea";
import { useFormContext } from "react-hook-form";

export function TaskDescriptionField() {
  const { register } = useFormContext();

  return (
    <Field className="gap-2">
      <Label htmlFor="description" className="text-sm font-medium">Description</Label>
      <Textarea
        id="description"
        {...register("description")}
        className="min-h-24 rounded-xl text-sm leading-relaxed"
        placeholder="Describe your task..."
      />
    </Field>
  );
}
