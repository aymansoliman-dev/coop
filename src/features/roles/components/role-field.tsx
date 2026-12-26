"use client";

import { useState } from "react";
import { useController, useFormContext } from "react-hook-form";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/shared/components/ui/combobox";
import { Field, FieldLabel } from "@/shared/components/ui/field";
import { useRoles } from "@/features/roles/hooks/use-roles";

export function RoleField() {
  const { control } = useFormContext<{ role: string | null }>();
  const { field } = useController({ name: "role", control });
  const { data: roles = [] } = useRoles(); // string[]

  // The input text is owned here, so the combobox can't reset it on blur
  const [text, setText] = useState(field.value ?? "");

  function commit(value: string) {
    setText(value);
    field.onChange(value.trim() ? value : null);
  }

  return (
    <Field className="flex-row gap-0 **:h-10!">
      <FieldLabel
        htmlFor="role"
        className="w-18! shrink-0 px-2 bg-accent rounded-l-md"
      >
        Role
      </FieldLabel>

      <Combobox
        autoHighlight
        items={roles}
        value={field.value ?? null}
        inputValue={text}
        onInputValueChange={() => {}} // typing is handled by the input's onChange below
        onValueChange={(role: string | null) => commit(role ?? "")}
      >
        <ComboboxInput
          id="role"
          placeholder="Choose or type your role"
          className="h-full bg-input/50 border-none rounded-l-none placeholder:text-xs md:placeholder:text-sm text-xs md:text-sm"
          maxLength={30}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            commit(e.target.value)
          }
          onBlur={field.onBlur}
        />
        <ComboboxContent className="max-h-60 overflow-y-auto">
          <ComboboxEmpty>
            &quot;{text}&quot; will be added as a new role when you finish
          </ComboboxEmpty>
          <ComboboxList>
            {(role: string) => (
              <ComboboxItem
                key={role}
                value={role}
                className="h-9 cursor-pointer"
              >
                {role}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}
