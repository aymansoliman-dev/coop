import { Field } from "@/shared/components/ui/field";
import { FileInput } from "@/features/projects/components/ui/file-input";

export function ProjectLogoField() {
  return (
    <Field className="w-fit flex-row gap-7">
      <FileInput
        name="logo"
        className="h-12! w-12! **:data-[slot=file-upload-list]:p-2"
      />
    </Field>
  );
}
