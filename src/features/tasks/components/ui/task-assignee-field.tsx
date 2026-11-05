import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/shared/components/ui/combobox";
import { Field } from "@/shared/components/ui/field";
import { Label } from "@/shared/components/ui/label";
import { Controller, useFormContext } from "react-hook-form";
import { useProjectCollaborators } from "@/features/collaborations/hooks/use-collaborators";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/shared/components/ui/avatar";
import { avatarFallbackText } from "@/shared/lib/utils";
import type { Collaborator } from "@/features/collaborations/types";
import { useMe } from "@/features/auth/hooks/use-me";

type TaskFormValues = {
  assignee: string | null;
};

function CollaboratorAvatar({
  collaborator,
  className,
}: {
  collaborator: Collaborator;
  className?: string;
}) {
  return (
    <Avatar className={className}>
      {collaborator.avatar ? (
        <AvatarImage
          src={collaborator.avatar}
          alt={collaborator.name}
        />
      ) : (
        <AvatarFallback>
          {avatarFallbackText(collaborator.name)}
        </AvatarFallback>
      )}
    </Avatar>
  );
}

export function TaskAssigneeField() {
  const { data: collaborators = [] } = useProjectCollaborators();
  const { data: me } = useMe();
  const { control } = useFormContext<TaskFormValues>();

  const getLabel = (collaborator: Collaborator) =>
    collaborator.id === me?.id ? "Self" : collaborator.name;

  return (
    <Field className="flex-row gap-0 border">
      <Label
        htmlFor="assignee"
        className="h-10 w-20! border-r px-2 text-muted-foreground"
      >
        Assignee
      </Label>

      <Controller
        name="assignee"
        control={control}
        render={({ field }) => {
          const selected =
            collaborators.find(
              (collaborator: Collaborator) =>
                collaborator.id === field.value
            ) ?? null;

          const filter = (collaborator: Collaborator, query: string) => {
            const q = query.trim().toLowerCase();

            if (!q) return true;

            return (
              collaborator.name.toLowerCase().includes(q) ||
              getLabel(collaborator).toLowerCase().includes(q)
            );
          };

          return (
            <Combobox
              autoHighlight
              items={collaborators}
              value={selected}
              onValueChange={(collaborator: Collaborator | null) => {
                field.onChange(collaborator?.id ?? null);
              }}
              itemToStringLabel={getLabel}
              itemToStringValue={(collaborator: Collaborator) =>
                String(collaborator.id)
              }
              isItemEqualToValue={(
                a: Collaborator,
                b: Collaborator
              ) => a.id === b.id}
              filter={filter}
            >
              <div className="relative h-10 flex-1">
                {selected && (
                  <CollaboratorAvatar
                    collaborator={selected}
                    className="pointer-events-none absolute left-0 top-0 z-10 h-10 w-10 border-r"
                  />
                )}

                <ComboboxInput
                  id="assignee"
                  placeholder="Choose an assignee"
                  className={`h-full border-none ${
                    selected ? "pl-12" : ""
                  }`}
                  onBlur={field.onBlur}
                />
              </div>

              <ComboboxContent className="max-h-32 overflow-y-auto border-b">
                <ComboboxEmpty>No collaborators</ComboboxEmpty>

                <ComboboxList className="p-0">
                  {(collaborator: Collaborator) => (
                    <ComboboxItem
                      key={collaborator.id}
                      value={collaborator}
                      className="h-10 cursor-pointer border-t border-x p-0"
                    >
                      <CollaboratorAvatar
                        collaborator={collaborator}
                        className="h-10 w-10 border-r"
                      />

                      {getLabel(collaborator)}
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          );
        }}
      />
    </Field>
  );
}
