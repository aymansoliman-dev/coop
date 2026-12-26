"use client";

import type { Collaborator } from "@/features/collaborations/types";
import { Drawer, DrawerContent } from "@/shared/components/ui/drawer";
import { useIsMobile } from "@/shared/hooks/use-mobile";
import { TaskDetails } from "@/features/tasks/components/task-details";
import { TaskEditForm } from "@/features/tasks/components/task-edit-form";
import { TaskStatusUpdateForm } from "@/features/tasks/components/task-status-update-form";
import type { Task } from "@/features/tasks/types";
import { useTask } from "@/features/tasks/hooks/use-task";

export function TaskDrawer({
  task,
  assignee,
  isSelf,
  isOwner,
  canEdit,
  open,
  isEditing,
  onEditingChange,
  onOpenChange,
}: {
  task: Task | null;
  assignee: Collaborator | null;
  isSelf: boolean;
  isOwner: boolean;
  canEdit: boolean;
  open: boolean;
  isEditing: boolean;
  onEditingChange: (editing: boolean) => void;
  onOpenChange: (open: boolean) => void;
}) {
  const isMobile = useIsMobile();
  const { data: cachedTask } = useTask(task, open);
  const currentTask = cachedTask ?? task;

  return (
    <Drawer
      open={open}
      onOpenChange={onOpenChange}
      swipeDirection={isMobile ? "down" : "right"}
    >
      <DrawerContent className="bg-background text-foreground data-[swipe-axis=x]:[--drawer-content-width:31rem]">
        {currentTask &&
          (isEditing && canEdit ? (
            isOwner ? (
              <TaskEditForm
                key={currentTask.id}
                task={currentTask}
                onDone={() => onEditingChange(false)}
              />
            ) : (
              <TaskStatusUpdateForm
                key={currentTask.id}
                task={currentTask}
                assignee={assignee}
                isSelf={isSelf}
                onDone={() => onEditingChange(false)}
              />
            )
          ) : (
            <TaskDetails
              task={currentTask}
              assignee={assignee}
              isSelf={isSelf}
              canEdit={canEdit}
              editActionLabel={isOwner ? "Edit task" : "Update status"}
              onEdit={() => onEditingChange(true)}
            />
          ))}
      </DrawerContent>
    </Drawer>
  );
}
