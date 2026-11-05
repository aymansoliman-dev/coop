import { Field } from "@/shared/components/ui/field";
import { Label } from "@/shared/components/ui/label";
import { Textarea } from "@/shared/components/ui/textarea";
import { useFormContext } from "react-hook-form";

export function TaskDescriptionField() {
  const { register } = useFormContext();

  return (
    <Field className="relative border">
      <Label
        htmlFor="description"
        className="absolute h-10 w-24! border-r border-b bg-card px-2 text-muted-foreground"
      >
        Description
      </Label>

      <Textarea
        id="description"
        {...register("description")}
        className="h-60! border-none pt-12"
        placeholder="Describe your task..."
      />
    </Field>
  );
}
