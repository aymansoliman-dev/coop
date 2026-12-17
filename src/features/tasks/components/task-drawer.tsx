"use client";

import type { Collaborator } from "@/features/collaborations/types";
import { Drawer, DrawerContent } from "@/shared/components/ui/drawer";
import { useIsMobile } from "@/shared/hooks/use-mobile";
import { TaskDetails } from "@/features/tasks/components/task-details";
import { TaskEditForm } from "@/features/tasks/components/task-edit-form";
import type { Task } from "./task-meta";

export function TaskDrawer({
  task,
  assignee,
  isSelf,
  collaborators,
  open,
  isEditing,
  onEditingChange,
  onOpenChange,
}: {
  task: Task | null;
  assignee: Collaborator | null;
  isSelf: boolean;
  collaborators: Collaborator[];
  open: boolean;
  isEditing: boolean;
  onEditingChange: (editing: boolean) => void;
  onOpenChange: (open: boolean) => void;
}) {
  const isMobile = useIsMobile();

  return (
    <Drawer
      open={open}
      onOpenChange={onOpenChange}
      swipeDirection={isMobile ? "down" : "right"}
    >
      <DrawerContent className="bg-background text-foreground data-[swipe-axis=x]:[--drawer-content-width:31rem]">
        {task &&
          (isEditing ? (
            <TaskEditForm
              key={task.id}
              task={task}
              collaborators={collaborators}
              onDone={() => onEditingChange(false)}
            />
          ) : (
            <TaskDetails
              task={task}
              assignee={assignee}
              isSelf={isSelf}
              onEdit={() => onEditingChange(true)}
            />
          ))}
      </DrawerContent>
    </Drawer>
  );
}
