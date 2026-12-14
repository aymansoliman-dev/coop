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
import { UserRoundIcon } from "lucide-react";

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
      {collaborator.avatar && (
        <AvatarImage src={collaborator.avatar} alt={collaborator.name} />
      )}
      <AvatarFallback>{avatarFallbackText(collaborator.name)}</AvatarFallback>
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
    <Field
      orientation="horizontal"
      className="min-w-0 min-h-14 justify-between gap-4 px-4 py-3"
    >
      <Controller
        name="assignee"
        control={control}
        render={({ field }) => {
          const selected =
            collaborators.find(
              (collaborator: Collaborator) => collaborator.id === field.value,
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
            <>
              <div className="flex min-w-0 flex-1 items-center gap-1">
                <Label htmlFor="assignee">
                  {selected ? (
                    <CollaboratorAvatar
                      collaborator={selected}
                      className="size-8 shrink-0 rounded-md overflow-hidden"
                    />
                  ) : (
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
                      <UserRoundIcon className="size-4" aria-hidden="true" />
                    </span>
                  )}
                </Label>
                <Combobox
                  autoHighlight
                  items={collaborators}
                  value={selected}
                  onValueChange={(collaborator: Collaborator | null) => {
                    field.onChange(collaborator?.id ?? null);
                  }}
                  itemToStringLabel={(collaborator: Collaborator) =>
                    collaborator.name
                  }
                  itemToStringValue={(collaborator: Collaborator) =>
                    String(collaborator.id)
                  }
                  isItemEqualToValue={(a: Collaborator, b: Collaborator) =>
                    a.id === b.id
                  }
                  filter={filter}
                >
                  <ComboboxInput
                    id="assignee"
                    placeholder="Choose an assignee"
                    className="min-w-0 max-w-48 flex-1 border-none bg-transparent shadow-none dark:bg-transparent placeholder:text-xs"
                    onBlur={field.onBlur}
                  />

                  <ComboboxContent className="max-h-32 overflow-y-auto border-b">
                    <ComboboxEmpty>No collaborators</ComboboxEmpty>

                    <ComboboxList className="p-0">
                      {(collaborator: Collaborator) => (
                        <ComboboxItem
                          key={collaborator.id}
                          value={collaborator}
                          className="cursor-pointer p-0"
                        >
                          <CollaboratorAvatar collaborator={collaborator} />

                          {getLabel(collaborator)}
                        </ComboboxItem>
                      )}
                    </ComboboxList>
                  </ComboboxContent>
                </Combobox>
              </div>
              <Label
                htmlFor="assignee"
                className="shrink-0 text-muted-foreground"
              >
                Assignee
              </Label>
            </>
          );
        }}
      />
    </Field>
  );
}
