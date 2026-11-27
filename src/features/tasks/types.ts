import type { StackItem } from "../stack/types";

export type Task = {
  id: string;
  title: string;
  description?: string | null;
  status: "backlog" | "pending" | "in progress" | "in review" | "done";
  created_at: string;
  due_date?: string | null;
  priority?: "lowest" | "low" | "medium" | "high" | "highest";
  stack: StackItem[] | [];
  assignee: string | null;
};

export type NewTask = Omit<Task, "id" | "created_at" | "status">
