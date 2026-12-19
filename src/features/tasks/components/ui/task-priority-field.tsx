import { Field } from "@/shared/components/ui/field";
import { Label } from "@/shared/components/ui/label";
import { Controller, useFormContext, useWatch } from "react-hook-form";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectLabel,
  SelectContent,
  SelectGroup,
  SelectItem,
} from "@/shared/components/ui/select";
import { PriorityIcon } from "@/assets/icons/priority-icon";
import type { TaskFormValues, TaskPriority } from "@/features/tasks/types";

type PriorityOptionData = {
  value: TaskPriority;
  label: string;
};

const PRIORITIES: PriorityOptionData[] = [
  { value: "highest", label: "Highest" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
  { value: "lowest", label: "Lowest" },
];

function PriorityOption({ option }: { option: PriorityOptionData }) {
  return (
    <span className="flex items-center gap-3">
      <PriorityIcon priority={option.value} colored />
      {option.label}
    </span>
  );
}

export function TaskPriorityField() {
  const { control } = useFormContext<TaskFormValues>();
  const priority: TaskPriority = useWatch({ control, name: "priority" });

  return (
    <Field
      orientation="horizontal"
      className="min-w-0 min-h-14 gap-2 border-b px-4 py-3"
    >
      <Label
        htmlFor="priority"
        className="flex shrink-0 items-center gap-3 text-muted-foreground"
      >
        <span className="flex size-8 items-center justify-center rounded-md bg-secondary">
          <PriorityIcon priority={priority} size={16} colored />
        </span>
      </Label>
      <Controller
        name="priority"
        control={control}
        rules={{ required: true }}
        render={({ field }) => {
          const selected = PRIORITIES.find(
            (option) => option.value === field.value,
          );

          return (
            <Select
              name={field.name}
              value={field.value}
              onValueChange={field.onChange}
            >
              <SelectTrigger
                id="priority"
                className="w-auto max-w-full border-0 text-right font-medium shadow-none"
                onBlur={field.onBlur}
                ref={field.ref}
              >
                <SelectValue placeholder="Select priority">
                  {selected?.label}
                </SelectValue>
              </SelectTrigger>

              <SelectContent className="border-0">
                <SelectGroup>
                  <SelectLabel>Priority</SelectLabel>

                  {PRIORITIES.map((option) => (
                    <SelectItem
                      key={option.value}
                      value={option.value}
                      className="cursor-pointer"
                    >
                      <PriorityOption option={option} />
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          );
        }}
      />
      <span className="ml-auto text-muted-foreground">Priority</span>
    </Field>
  );
}
