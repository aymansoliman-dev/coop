import {
  CheckIcon,
  CircleDashedIcon,
  ClockIcon,
  EyeIcon,
  LoaderIcon,
  MonitorIcon,
  PaletteIcon,
  ServerIcon,
  CloudIcon,
  PaintbrushIcon,
  WorkflowIcon,
  ShieldCheckIcon,
  TagIcon,
} from "lucide-react";
import type { TaskCategory, TaskPriority, TaskStatus } from "../types";

export const PRIORITIES: TaskPriority[] = [
  "lowest",
  "low",
  "medium",
  "high",
  "highest",
];
export const STATUSES: TaskStatus[] = [
  "backlog",
  "pending",
  "in progress",
  "in review",
  "done",
];
export const CATEGORIES: TaskCategory[] = [
  "Frontend",
  "UI/UX",
  "Backend",
  "DevOps",
  "Design",
  "CI/CD",
  "Security",
  "other",
];

export const statusConfig = {
  backlog: {
    label: "Backlog",
    icon: CircleDashedIcon,
    color: "text-slate-400",
  },
  pending: { label: "Pending", icon: ClockIcon, color: "text-yellow-500" },
  "in progress": {
    label: "In Progress",
    icon: LoaderIcon,
    color: "text-blue-500",
  },
  "in review": { label: "In Review", icon: EyeIcon, color: "text-purple-500" },
  done: { label: "Done", icon: CheckIcon, color: "text-green-500" },
};

export const categoryConfig = {
  Frontend: {
    icon: MonitorIcon,
    color: "text-blue-500",
  },
  "UI/UX": {
    icon: PaletteIcon,
    color: "text-purple-500",
  },
  Backend: {
    icon: ServerIcon,
    color: "text-green-500",
  },
  DevOps: {
    icon: CloudIcon,
    color: "text-orange-500",
  },
  Design: {
    icon: PaintbrushIcon,
    color: "text-pink-500",
  },
  "CI/CD": {
    icon: WorkflowIcon,
    color: "text-cyan-500",
  },
  Security: {
    icon: ShieldCheckIcon,
    color: "text-red-500",
  },
  other: {
    icon: TagIcon,
    color: "text-slate-400",
  },
};

export const label = (value: string | null | undefined) =>
  value
    ? value.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase())
    : "—";

export const normalizeStatus = (status: string) =>
  status.trim().toLowerCase().replace(/_/g, " ");

const dateFormat = new Intl.DateTimeFormat(undefined, {
  year: "numeric",
  month: "short",
  day: "numeric",
});

export const formatDate = (value: string | null | undefined) =>
  value ? dateFormat.format(new Date(value)) : "—";
