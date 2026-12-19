export type TaskPriority = "lowest" | "low" | "medium" | "high" | "highest";

export type TaskStatus =
  | "backlog"
  | "pending"
  | "in progress"
  | "in review"
  | "done";

export type TaskCategory =
  | "Frontend"
  | "UI/UX"
  | "Backend"
  | "DevOps"
  | "Design"
  | "CI/CD"
  | "Security"
  | "other";

export type Task = {
  id: string;
  project_id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  created_at: string;
  due_date: string | null;
  priority: TaskPriority | null;
  stack: string[] | null;
  category: TaskCategory | null;
  assignee: string | null;
};

export type TaskFormValues = {
  title: string;
  description: string;
  status: TaskStatus;
  due_date: string | null;
  priority: TaskPriority;
  stack: string[];
  category: TaskCategory | null;
  assignee: string | null;
};

export type NewTask = Pick<
  TaskFormValues,
  "title" | "description" | "priority" | "category" | "due_date"
> & {
  stack: string[];
  assignee: string | null;
};

export type TaskChanges = Partial<
  Omit<
    Pick<
      TaskFormValues,
      | "title"
      | "description"
      | "status"
      | "due_date"
      | "priority"
      | "stack"
      | "category"
      | "assignee"
    >,
    "description"
  >
> & {
  description?: string | null;
};
