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

export type Task = {
  id: string;
  title: string;
  description: string | null;
  priority: string;
  status: string;
  category: string | null;
  due_date: string | null;
  project_id: string;
  assignee: string | null;
  created_at: string;
  assignee_name?: string | null;
};

export const PRIORITIES = ["lowest", "low", "medium", "high", "highest"];
export const STATUSES = [
  "backlog",
  "pending",
  "in progress",
  "in review",
  "done",
];
export const CATEGORIES = [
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

export const label = (value: string) =>
  value.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase());

export const normalizeStatus = (status: string) =>
  status.trim().toLowerCase().replace(/_/g, " ");

const dateFormat = new Intl.DateTimeFormat(undefined, {
  year: "numeric",
  month: "short",
  day: "numeric",
});

export const formatDate = (value: string | null) =>
  value ? dateFormat.format(new Date(value)) : "—";
