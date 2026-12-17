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
import { useWatch } from "react-hook-form";
import { CircleDashedIcon } from "lucide-react";
import { normalizeStatus, statusConfig } from "../task-meta";

type TaskFormValues = { status: string };

const STATUSES = Object.entries(statusConfig).map(([value, config]) => ({
  value,
  ...config,
}));

export function TaskStatusField() {
  const { control } = useFormContext<TaskFormValues>();
  const status = useWatch({ control, name: "status" });

  const current =
    statusConfig[normalizeStatus(status) as keyof typeof statusConfig];
  const CurrentIcon = current?.icon ?? CircleDashedIcon;

  return (
    <Field
      orientation="horizontal"
      className="min-w-0 min-h-14 gap-2 border-b px-4 py-3"
    >
      <Label
        htmlFor="status"
        className="flex shrink-0 items-center gap-3 text-muted-foreground"
      >
        <span className="flex size-8 items-center justify-center rounded-md bg-secondary">
          <CurrentIcon className={`size-4 ${current?.color ?? ""}`} />
        </span>
      </Label>
      <Controller
        name="status"
        control={control}
        rules={{ required: true }}
        render={({ field }) => (
          <Select
            name={field.name}
            value={field.value}
            onValueChange={field.onChange}
          >
            <SelectTrigger
              id="status"
              className="w-auto max-w-full border-0 text-right font-medium shadow-none"
              onBlur={field.onBlur}
              ref={field.ref}
            >
              <SelectValue placeholder="Select status">
                {STATUSES.find((s) => s.value === field.value)?.label}
              </SelectValue>
            </SelectTrigger>

            <SelectContent className="border-0">
              <SelectGroup>
                <SelectLabel>Status</SelectLabel>
                {STATUSES.map((option) => (
                  <SelectItem
                    key={option.value}
                    value={option.value}
                    className="cursor-pointer"
                  >
                    <span className="flex items-center gap-3">
                      <option.icon className={`size-4 ${option.color}`} />
                      {option.label}
                    </span>
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        )}
      />
      <span className="ml-auto text-muted-foreground">Status</span>
    </Field>
  );
}
