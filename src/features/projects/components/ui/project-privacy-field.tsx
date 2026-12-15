import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectLabel,
  SelectContent,
  SelectGroup,
  SelectItem,
} from "@/shared/components/ui/select";
import { Field, FieldLabel, FieldContent } from "@/shared/components/ui/field";
import { Controller, useFormContext } from "react-hook-form";

type ProjectFormValues = { privacy: string };

export function ProjectPrivacyField() {
  const { control } = useFormContext<ProjectFormValues>();

  return (
    <Field className="flex-row gap-2.5">
      <FieldLabel htmlFor="privacy" className="w-fit!">
        Privacy
      </FieldLabel>
      <FieldContent>
        <Controller
          name="privacy"
          control={control}
          rules={{ required: true }}
          render={({ field }) => (
            <Select
              name={field.name}
              value={field.value}
              onValueChange={field.onChange}
            >
              <SelectTrigger id="privacy" className="h-full! w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Privacy</SelectLabel>
                  <SelectItem value="Public" className="h-10">
                    Public
                  </SelectItem>
                  <SelectItem value="Private" className="h-10">
                    Private
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          )}
        />
      </FieldContent>
    </Field>
  );
}
