import { Field } from "@/shared/components/ui/field";
import { Label } from "@/shared/components/ui/label";
import { Controller, useFormContext } from "react-hook-form";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectLabel,
  SelectContent,
  SelectGroup,
  SelectItem,
} from "@/shared/components/ui/select";
import {
  type TaskPriority,
  PriorityIcon,
} from "@/assets/icons/priority-icon";

type TaskFormValues = {
  priority: string;
};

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

  return (
    <Field className="flex-row gap-0 border">
      <Label
        htmlFor="priority"
        className="w-24! border-r px-2 text-muted-foreground"
      >
        Priority
      </Label>

      <Controller
        name="priority"
        control={control}
        rules={{ required: true }}
        render={({ field }) => {
          const selected = PRIORITIES.find(
            (option) => option.value === field.value
          );

          return (
            <Select
              name={field.name}
              value={field.value}
              onValueChange={field.onChange}
            >
              <SelectTrigger
                id="priority"
                className="h-full!"
                onBlur={field.onBlur}
                ref={field.ref}
              >
                <SelectValue placeholder="Select priority">
                  {selected && <PriorityOption option={selected} />}
                </SelectValue>
              </SelectTrigger>

              <SelectContent className="border-0">
                <SelectGroup>
                  <SelectLabel>Priority</SelectLabel>

                  {PRIORITIES.map((option) => (
                    <SelectItem
                      key={option.value}
                      value={option.value}
                      className="h-10 cursor-pointer"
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
    </Field>
  );
}
