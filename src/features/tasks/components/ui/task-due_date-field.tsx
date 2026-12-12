import { Field } from "@/shared/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/shared/components/ui/input-group";
import { Label } from "@/shared/components/ui/label";
import { useState } from "react";
import { parseDate } from "chrono-node";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/shared/components/ui/popover";
import { CalendarDaysIcon, CalendarIcon, InfoIcon } from "lucide-react";
import { Calendar } from "@/shared/components/ui/calendar";
import { useFormContext, useWatch } from "react-hook-form";

type TaskFormValues = {
  due_date: string | null;
};

function formatDate(date: Date | undefined) {
  if (!date) return "";

  return date.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function toDateString(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function fromDateString(value: string | null): Date | undefined {
  if (!value) return undefined;

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return undefined;

  const [, year, month, day] = match;
  const date = new Date(Number(year), Number(month) - 1, Number(day));

  return toDateString(date) === value ? date : undefined;
}

function startOfDay(date: Date) {
  const normalized = new Date(date);
  normalized.setHours(0, 0, 0, 0);
  return normalized;
}

function parse(text: string) {
  const parsed = parseDate(text);
  return parsed ? startOfDay(parsed) : undefined;
}

export function TaskDueDateField() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");

  const { control, setValue: setFormValue } =
    useFormContext<TaskFormValues>();

  const dueDate = useWatch({
    control,
    name: "due_date",
  });

  const date = fromDateString(dueDate);

  const parsedInput = value.trim() ? parse(value) : undefined;
  const isInvalid = value.trim() !== "" && !parsedInput;

  function updateDate(next: Date | undefined) {
    const normalized = next ? startOfDay(next) : undefined;

    setFormValue(
      "due_date",
      normalized ? toDateString(normalized) : null,
      {
        shouldDirty: true,
        shouldValidate: true,
      },
    );

    setValue(formatDate(normalized));
  }

  return (
    <div className="border-b px-4 py-3">
      <Field orientation="horizontal" className="min-w-0 min-h-8 justify-between gap-4">
        <Label htmlFor="due_date" className="flex shrink-0 items-center gap-3 text-muted-foreground">
          <span className="flex size-8 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
            <CalendarDaysIcon className="size-4" aria-hidden="true" />
          </span>
          Due date
        </Label>

        <InputGroup className="w-auto min-w-0 max-w-48 flex-1 border-none bg-transparent shadow-none dark:bg-transparent">
          <InputGroupInput
            id="due_date"
            value={value}
            placeholder="Tomorrow or next week"
            aria-invalid={isInvalid}
            onChange={(event) => {
              const text = event.target.value;
              setValue(text);

              const parsed = text.trim() ? parse(text) : undefined;

              // Only update the form when the input is empty or valid.
              if (!text.trim() || parsed) {
                setFormValue(
                  "due_date",
                  parsed ? toDateString(parsed) : null,
                  {
                    shouldDirty: true,
                    shouldValidate: true,
                  },
                );
              }
            }}
            onBlur={() => {
              if (parsedInput) {
                updateDate(parsedInput);
              }
            }}
            onKeyDown={(event) => {
              if (event.nativeEvent.isComposing || event.keyCode === 229) return;
              if (event.key === "ArrowDown") {
                event.preventDefault();
                setOpen(true);
              }

              if (event.key === "Enter" && parsedInput) {
                event.preventDefault();
                updateDate(parsedInput);
              }
            }}
          />

          <InputGroupAddon align="inline-end">
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger
                render={
                  <InputGroupButton
                    type="button"
                    id="date-picker"
                    variant="ghost"
                    size="icon-xs"
                    aria-label="Select date"
                  >
                    <CalendarIcon />
                    <span className="sr-only">Select Date</span>
                  </InputGroupButton>
                }
              />

              <PopoverContent
                className="w-auto p-0"
                align="end"
                sideOffset={8}
              >
                <Calendar
                  mode="single"
                  selected={date}
                  captionLayout="dropdown"
                  defaultMonth={date}
                  onSelect={(picked) => {
                    updateDate(picked);
                    setOpen(false);
                  }}
                />
              </PopoverContent>
            </Popover>
          </InputGroupAddon>
        </InputGroup>
      </Field>

      <div className="mx-1 mt-2 flex items-center gap-1 text-xs text-muted-foreground">
        <InfoIcon size={14} />

        {isInvalid ? (
          "Couldn't understand that date"
        ) : date ? (
          <>
            Your task due date will be set to{" "}
            <span className="font-medium">{formatDate(date)}</span>
          </>
        ) : (
          "No due date"
        )}
      </div>
    </div>
  );
}
