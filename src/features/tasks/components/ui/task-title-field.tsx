import { Field } from "@/shared/components/ui/field";
import { Label } from "@/shared/components/ui/label";
import { Input } from "@/shared/components/ui/input";
import { useFormContext } from "react-hook-form";

export function TaskTitleField() {
  const { register } = useFormContext();

  return (
    <Field className="flex-row gap-0 border">
      <Label
        htmlFor="title"
        className="w-24! border-r px-2 text-muted-foreground"
      >
        Title
      </Label>

      <Input
        id="title"
        {...register("title", { required: true })}
        className="border-none"
        placeholder="Enter task title"
      />
    </Field>
  );
}
