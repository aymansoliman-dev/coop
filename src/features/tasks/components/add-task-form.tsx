import { Button } from "@/shared/components/ui/button";
import { useIsMobile } from "@/shared/hooks/use-mobile";
import { PlusIcon } from "lucide-react";
import { useAddTaskStore } from "@/features/tasks/stores/add-task-store";
import { FormProvider, useForm, type SubmitHandler } from "react-hook-form";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerTitle,
  DrawerFooter,
  DrawerClose,
} from "@/shared/components/ui/drawer";
import {
  TaskTitleField,
  TaskDescriptionField,
  TaskPriorityField,
  // TaskCategoryField,
  TaskStackField,
  TaskDueDateField,
  TaskAssigneeField,
  TaskCategoryField,
} from "@/features/tasks/components/ui";
import { useAddTask } from "@/features/tasks/hooks/use-add-task";
import { KBD } from "@/shared/components/kbd";
import { useParams } from "next/navigation";
import type { NewTask } from "@/features/tasks/types";

type TaskFormValues = {
  title: string;
  description: string | null;
  priority: string;
  category: string | null;
  stack: string[] | string | null;
  assignee: string | null;
  due_date: string | null; // YYYY-MM-DD
};

function toStack(value: TaskFormValues["stack"]): string[] {
  if (Array.isArray(value)) return value;
  return (value ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

export function AddTaskForm() {
  const { projectId } = useParams() as { projectId: string };
  const isMobile = useIsMobile();
  const open = useAddTaskStore((s) => s.open);
  const setOpen = useAddTaskStore((s) => s.setOpen);
  const { mutate: addTask } = useAddTask();

  const form = useForm<TaskFormValues>({
    defaultValues: {
      title: "",
      description: "",
      priority: "medium",
      category: null,
      stack: null,
      assignee: null,
      due_date: null,
    },
    mode: "onChange",
  });
  const { handleSubmit, reset } = form;

  const onSubmit: SubmitHandler<TaskFormValues> = (values) => {
    const newTaskData: NewTask = {
      title: values.title.trim(),
      description: values.description,
      priority: values.priority.toLowerCase() as NewTask["priority"],
      stack: toStack(values.stack) as NewTask["stack"],
      assignee: values.assignee || null,
      due_date: values.due_date || null,
    };

    addTask(
      { projectId, newTaskData },
      {
        onSuccess: () => {
          reset();
          setOpen(false);
        },
      },
    );
  };

  return (
    <Drawer
      open={open}
      onOpenChange={setOpen}
      disablePointerDismissal
      swipeDirection={isMobile ? "down" : "right"}
    >
      <DrawerTrigger
        render={
          <Button className="flex items-center gap-2 rounded-md">
            <PlusIcon />
            <span className="hidden sm:inline">Add Task</span>
            <KBD
              className="ml-2 hidden md:flex h-auto bg-primary-foreground/20 text-primary-foreground"
              action={() => setOpen(true)}
              enabled={!!projectId}
            >
              Alt + N
            </KBD>
          </Button>
        }
      />

      <DrawerContent className="bg-background text-foreground data-[swipe-axis=x]:[--drawer-content-width:31rem]">
        <DrawerTitle className="sr-only">Add new task</DrawerTitle>
        <FormProvider {...form}>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex min-h-0 flex-1 flex-col"
          >
            <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-5 py-4">
              <TaskTitleField />
              <TaskDescriptionField />
              <section
                className="flex flex-col gap-4 mt-2"
                aria-labelledby="new-task-details-heading"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3
                    id="new-task-details-heading"
                    className="text-sm font-medium"
                  >
                    The details
                  </h3>
                  <span className="text-sm text-muted-foreground">
                    At a glance
                  </span>
                </div>
                <div className="overflow-hidden rounded-xl border bg-card text-card-foreground">
                  <TaskPriorityField />
                  {/* <TaskCategoryField /> */}
                  <TaskDueDateField />
                  <TaskCategoryField />
                  <TaskAssigneeField />
                </div>
              </section>
              <TaskStackField />
            </div>
            <DrawerFooter className="border-t p-5 flex-row *:grow *:rounded-md">
              <Button type="submit">Add Task</Button>
              <DrawerClose
                render={
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => reset()}
                  />
                }
              >
                Discard
              </DrawerClose>
            </DrawerFooter>
          </form>
        </FormProvider>
      </DrawerContent>
    </Drawer>
  );
}
