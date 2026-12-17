import { TagIcon } from "lucide-react";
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
import { CATEGORIES, categoryConfig, label, type Task } from "../task-meta";

type TaskFormValues = Pick<Task, "category">;

function CategoryOption({ value }: { value: string }) {
  const config = categoryConfig[value as keyof typeof categoryConfig];
  const Icon = config?.icon;

  return (
    <span className="flex items-center gap-3">
      {Icon && <Icon className={`size-4 ${config.color}`} />}
      {label(value)}
    </span>
  );
}

export function TaskCategoryField() {
  const { control } = useFormContext<TaskFormValues>();
  const category = useWatch({ control, name: "category" });

  const selectedCategory = category
    ? categoryConfig[category as keyof typeof categoryConfig]
    : undefined;

  const SelectedIcon = selectedCategory?.icon;

  return (
    <Field
      orientation="horizontal"
      className="min-w-0 min-h-14 gap-2 border-b px-4 py-3"
    >
      <Label
        htmlFor="category"
        className="flex shrink-0 items-center gap-3 text-muted-foreground"
      >
        <span className="flex size-8 items-center justify-center rounded-md bg-secondary">
          {SelectedIcon ? (
            <SelectedIcon className={`size-4 ${selectedCategory.color}`} />
          ) : (
            <TagIcon className="size-4 text-muted-foreground" />
          )}
        </span>
      </Label>

      <Controller
        name="category"
        control={control}
        render={({ field }) => (
          <Select
            name={field.name}
            value={field.value ?? ""}
            onValueChange={field.onChange}
          >
            <SelectTrigger
              id="category"
              className="w-auto max-w-full border-0 text-right font-medium shadow-none"
              onBlur={field.onBlur}
              ref={field.ref}
            >
              <SelectValue placeholder="Select category">
                {field.value ? label(field.value) : undefined}
              </SelectValue>
            </SelectTrigger>

            <SelectContent className="border-0">
              <SelectGroup>
                <SelectLabel>Category</SelectLabel>

                {CATEGORIES.map((value) => (
                  <SelectItem
                    key={value}
                    value={value}
                    className="cursor-pointer"
                  >
                    <CategoryOption value={value} />
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        )}
      />
      <span className="ml-auto text-muted-foreground">Category</span>
    </Field>
  );
}
