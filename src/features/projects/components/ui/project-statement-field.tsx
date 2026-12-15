import { Textarea } from "@/shared/components/ui/textarea";
import { Field } from "@/shared/components/ui/field";
import { useFormContext } from "react-hook-form";

type ProjectFormValues = { statement: string };

export function ProjectStatementField() {
  const { register } = useFormContext<ProjectFormValues>();

  return (
    <Field className="min-h-0 grow">
      <Textarea
        id="statement"
        placeholder="Project Statement"
        className="h-full min-h-0 resize-none overflow-y-auto border-none"
        {...register("statement")}
      />
    </Field>
  );
}
