import { Button } from "@/shared/components/ui/button";
import { useIsMobile } from "@/shared/hooks/use-mobile";
import { PlusIcon } from "lucide-react";
import { useAddTaskStore } from "@/features/tasks/stores/add-task-store";
import { FormProvider, useForm, type SubmitHandler } from "react-hook-form";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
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
          <Button className="flex items-center gap-2 rounded-lg">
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

      <DrawerContent>
        <DrawerHeader className="gap-1">
          <DrawerTitle>Add new task</DrawerTitle>
        </DrawerHeader>

        <div className="grow">
          <FormProvider {...form}>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex h-full flex-col gap-3 p-4"
            >
              <TaskTitleField />
              <TaskDescriptionField />
              <TaskPriorityField />
              {/* <TaskCategoryField /> */}
              <TaskStackField />
              <TaskAssigneeField />
              <TaskDueDateField />

              <DrawerFooter className="flex-row p-0 *:grow">
                <Button type="submit">Add Task</Button>
                <DrawerClose
                  render={
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => reset()}
                      className="border"
                    />
                  }
                >
                  Discard
                </DrawerClose>
              </DrawerFooter>
            </form>
          </FormProvider>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
