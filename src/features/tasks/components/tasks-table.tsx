"use client";

import * as React from "react";
import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  ArrowDownWideNarrowIcon,
  ArrowUpNarrowWideIcon,
  ChevronDownIcon,
  Columns3Icon,
  EllipsisVerticalIcon,
  GripVerticalIcon,
  LoaderIcon,
  CheckIcon,
  CircleDashedIcon,
  ClockIcon,
  EyeIcon,
  CalendarDaysIcon,
  CalendarPlusIcon,
  TagIcon,
} from "lucide-react";
import { toast } from "sonner";

import { useIsMobile } from "@/shared/hooks/use-mobile";
import { useTasks } from "@/features/tasks/hooks/use-tasks";
import { useDeleteTask } from "@/features/tasks/hooks/use-delete-task";
import { useTasksTableStore } from "@/features/tasks/stores/tasks-table-store";
import { useProjectCollaborators } from "@/features/collaborations/hooks/use-collaborators";
import { useMe } from "@/features/auth/hooks/use-me";
import type { Collaborator } from "@/features/collaborations/types";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/shared/components/ui/avatar";
import { avatarFallbackText } from "@/shared/lib/utils";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Checkbox } from "@/shared/components/ui/checkbox";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerTitle,
} from "@/shared/components/ui/drawer";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import { Label } from "@/shared/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table";
import { AddTaskForm } from "./add-task-form";
import {
  type TaskPriority,
  PriorityIcon,
  normalizePriority,
} from "@/assets/icons/priority-icon";
import { useParams } from "next/navigation";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

// Enum columns are typed as string on purpose: swap in your real
// task_priority / task_status / task_category unions if you have them.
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
  // Not a column on tasks: join users in your query if you want a name here.
  assignee_name?: string | null;
};

export type ColumnId =
  "title" | "status" | "priority" | "category" | "due_date" | "assignee";

const COLUMNS: {
  id: ColumnId;
  header: string;
  canHide: boolean;
  // rem. Title has no width: it absorbs the leftover space.
  width?: number;
}[] = [
  { id: "title", header: "Title", canHide: false },
  { id: "status", header: "Status", canHide: true, width: 9 },
  { id: "priority", header: "Priority", canHide: true, width: 8 },
  { id: "category", header: "Category", canHide: true, width: 10 },
  { id: "due_date", header: "Due date", canHide: true, width: 9 },
  { id: "assignee", header: "Assignee", canHide: true, width: 12 },
];

// Fixed leading/trailing columns, in rem.
const DRAG_COL_REM = 3;
const SELECT_COL_REM = 3;
const ACTIONS_COL_REM = 3;

const NO_TASKS: Task[] = [];

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

const label = (value: string) =>
  value.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase());

const dateFormat = new Intl.DateTimeFormat(undefined, {
  year: "numeric",
  month: "short",
  day: "numeric",
});

const formatDate = (value: string | null) =>
  value ? dateFormat.format(new Date(value)) : "—";

function readOrder(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeOrder(key: string, order: string[]) {
  try {
    window.localStorage.setItem(key, JSON.stringify(order));
  } catch {
    // storage full or blocked: the order just won't persist
  }
}

/* -------------------------------------------------------------------------- */
/* Sorting                                                                    */
/* -------------------------------------------------------------------------- */

export type SortBy = "manual" | "due_date" | "priority" | "category" | "status";
export type SortDirection = "asc" | "desc";

const SORT_ITEMS: { label: string; value: SortBy }[] = [
  { label: "Custom order", value: "manual" },
  { label: "Sort by due date", value: "due_date" },
  { label: "Sort by priority", value: "priority" },
  { label: "Sort by category", value: "category" },
  { label: "Sort by status", value: "status" },
];

type TablePreferences = {
  columnVisibility: Partial<Record<ColumnId, boolean>>;
  sortBy: SortBy;
  sortDirection: SortDirection;
};

const DEFAULT_TABLE_PREFERENCES: TablePreferences = {
  columnVisibility: {},
  sortBy: "manual",
  sortDirection: "asc",
};

function readTablePreferences(key: string): TablePreferences {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return DEFAULT_TABLE_PREFERENCES;

    const parsed = JSON.parse(raw) as Partial<TablePreferences>;
    const columnVisibility: Partial<Record<ColumnId, boolean>> = {};

    for (const column of COLUMNS) {
      const value = parsed.columnVisibility?.[column.id];
      if (typeof value === "boolean") {
        columnVisibility[column.id] = value;
      }
    }

    const validSortBy = SORT_ITEMS.some((item) => item.value === parsed.sortBy);

    return {
      columnVisibility,
      sortBy: validSortBy ? parsed.sortBy! : "manual",
      sortDirection: parsed.sortDirection === "desc" ? "desc" : "asc",
    };
  } catch {
    return DEFAULT_TABLE_PREFERENCES;
  }
}

function writeTablePreferences(key: string, preferences: TablePreferences) {
  try {
    window.localStorage.setItem(key, JSON.stringify(preferences));
  } catch {
    // Storage may be full or unavailable; the table still works for this session.
  }
}

// Higher number = more urgent
const PRIORITY_RANK: Record<TaskPriority, number> = {
  lowest: 0,
  low: 1,
  medium: 2,
  high: 3,
  highest: 4,
};

// Explicit workflow order for status sorting.
const STATUS_RANK: Record<string, number> = {
  backlog: 0,
  pending: 1,
  "in progress": 2,
  "in review": 3,
  done: 4,
};

function normalizeStatus(status: string): string {
  return status.trim().toLowerCase().replace(/_/g, " ");
}

// Rows with an empty value always go last, in either direction. Ties keep
// the custom (dragged) order because Array.prototype.sort is stable.
function sortTasks(tasks: Task[], sortBy: SortBy, direction: SortDirection) {
  if (sortBy === "manual") return tasks;

  const sign = direction === "asc" ? 1 : -1;
  const key = (t: Task): string | number | null => {
    switch (sortBy) {
      case "due_date":
        return t.due_date ? new Date(t.due_date).getTime() : null;
      case "priority": {
        const p = normalizePriority(t.priority);
        return p ? PRIORITY_RANK[p] : null;
      }
      case "category":
        return t.category;
      case "status": {
        const normalizedStatus = normalizeStatus(t.status);
        return STATUS_RANK[normalizedStatus] ?? null;
      }
      default:
        return null;
    }
  };

  return [...tasks].sort((a, b) => {
    const x = key(a);
    const y = key(b);
    if (x === null && y === null) return 0;
    if (x === null) return 1;
    if (y === null) return -1;
    if (typeof x === "number" && typeof y === "number") return (x - y) * sign;
    return String(x).localeCompare(String(y)) * sign;
  });
}

/* -------------------------------------------------------------------------- */
/* Assignee display (same look as the combobox item)                          */
/* -------------------------------------------------------------------------- */

function CollaboratorAvatar({
  collaborator,
  className,
}: {
  collaborator: Collaborator;
  className?: string;
}) {
  return (
    <Avatar className={className}>
      {collaborator.avatar ? (
        <AvatarImage src={collaborator.avatar} alt={collaborator.name} />
      ) : (
        <AvatarFallback className="text-xs">
          {avatarFallbackText(collaborator.name)}
        </AvatarFallback>
      )}
    </Avatar>
  );
}

function AssigneeCell({
  collaborator,
  isSelf,
  fallbackName,
}: {
  collaborator: Collaborator | null;
  isSelf: boolean;
  fallbackName?: string | null;
}) {
  if (!collaborator) {
    return <span className="text-muted-foreground">{fallbackName ?? "—"}</span>;
  }

  return (
    <div className="flex min-w-0 items-center gap-2">
      <CollaboratorAvatar
        collaborator={collaborator}
        className="size-6 shrink-0 rounded-lg overflow-hidden"
      />
      <span className="truncate hidden lg:inline text-muted-foreground text-sm">
        {isSelf ? "Self" : collaborator.name}
      </span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Column widths (shared by the header table and the body table)              */
/* -------------------------------------------------------------------------- */

function ColGroup({ columns }: { columns: ColumnId[] }) {
  return (
    <colgroup>
      <col style={{ width: `${DRAG_COL_REM}rem` }} />
      <col style={{ width: `${SELECT_COL_REM}rem` }} />
      {columns.map((id) => {
        const width = COLUMNS.find((c) => c.id === id)?.width;
        return (
          <col key={id} style={width ? { width: `${width}rem` } : undefined} />
        );
      })}
      <col style={{ width: `${ACTIONS_COL_REM}rem` }} />
    </colgroup>
  );
}

/* -------------------------------------------------------------------------- */
/* Row                                                                        */
/* -------------------------------------------------------------------------- */

const statusConfig = {
  backlog: {
    label: "Backlog",
    icon: CircleDashedIcon,
    color: "text-slate-400",
  },
  pending: {
    label: "Pending",
    icon: ClockIcon,
    color: "text-yellow-500",
  },
  "in progress": {
    label: "In Progress",
    icon: LoaderIcon,
    color: "text-blue-500",
  },
  "in review": {
    label: "In Review",
    icon: EyeIcon,
    color: "text-purple-500",
  },
  done: {
    label: "Done",
    icon: CheckIcon,
    color: "text-green-500",
  },
};

function TaskRow({
  task,
  assignee,
  isSelf,
  columns,
  isSelected,
  dragDisabled,
  onSelectedChange,
  onView,
  onEdit,
  onDelete,
}: {
  task: Task;
  assignee: Collaborator | null;
  isSelf: boolean;
  columns: ColumnId[];
  isSelected: boolean;
  dragDisabled: boolean;
  onSelectedChange: (checked: boolean) => void;
  onView: (task: Task) => void;
  onEdit?: (task: Task) => void;
  onDelete?: (task: Task) => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id, disabled: dragDisabled });

  function renderCell(id: ColumnId) {
    switch (id) {
      case "title":
        return (
          <Button
            variant="link"
            className="w-fit px-0 text-left text-foreground"
            onClick={() => onView(task)}
          >
            {task.title}
          </Button>
        );
      case "status": {
        const normalizedStatus = normalizeStatus(task.status);
        const config =
          normalizedStatus in statusConfig
            ? statusConfig[normalizedStatus as keyof typeof statusConfig]
            : undefined;

        return (
          <Badge
            variant="outline"
            className="px-1.5 text-muted-foreground border-none"
          >
            {config && <config.icon className={config.color} />}
            <span className="hidden lg:inline">{label(task.status)}</span>
          </Badge>
        );
      }
      case "priority":
        return (
          <Badge
            variant="outline"
            className="px-1.5 text-muted-foreground border-none"
          >
            <PriorityIcon priority={task.priority} colored />
            <span className="hidden lg:inline">{label(task.priority)}</span>
          </Badge>
        );
      case "category":
        return task.category ? (
          <div className="w-32">
            <Badge variant="outline" className="px-1.5 text-muted-foreground">
              {label(task.category)}
            </Badge>
          </div>
        ) : (
          <span className="text-muted-foreground">—</span>
        );
      case "due_date":
        return (
          <span className="text-muted-foreground text-xs">
            {formatDate(task.due_date)}
          </span>
        );
      case "assignee":
        return (
          <AssigneeCell
            collaborator={assignee}
            isSelf={isSelf}
            fallbackName={task.assignee_name}
          />
        );
    }
  }

  return (
    <TableRow
      ref={setNodeRef}
      data-state={isSelected && "selected"}
      data-dragging={isDragging}
      className="relative z-0 data-[dragging=true]:z-10 data-[dragging=true]:opacity-80"
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
    >
      <TableCell>
        <Button
          {...attributes}
          {...listeners}
          variant="ghost"
          size="icon"
          disabled={dragDisabled}
          className="size-7 cursor-grab text-muted-foreground hover:bg-transparent"
        >
          <GripVerticalIcon className="size-3 text-muted-foreground" />
          <span className="sr-only">Drag to reorder</span>
        </Button>
      </TableCell>

      <TableCell>
        <div className="flex items-center justify-center">
          <Checkbox
            checked={isSelected}
            onCheckedChange={(value) => onSelectedChange(!!value)}
            aria-label="Select row"
            className="rounded-md"
          />
        </div>
      </TableCell>

      {columns.map((id) => (
        <TableCell key={id}>{renderCell(id)}</TableCell>
      ))}

      <TableCell>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                className="flex size-8 text-muted-foreground data-open:bg-muted"
                size="icon"
              />
            }
          >
            <EllipsisVerticalIcon />
            <span className="sr-only">Open menu</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-32 *:cursor-pointer">
            <DropdownMenuItem onClick={() => onView(task)}>
              View
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onEdit?.(task)}>
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => {
                navigator.clipboard.writeText(task.id);
                toast.success("Task ID copied");
              }}
            >
              Copy ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              variant="destructive"
              onClick={() => onDelete?.(task)}
            >
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  );
}

/* -------------------------------------------------------------------------- */
/* Drawer                                                                     */
/* -------------------------------------------------------------------------- */

function TaskDrawer({
  task,
  assignee,
  isSelf,
  open,
  onOpenChange,
}: {
  task: Task | null;
  assignee: Collaborator | null;
  isSelf: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const isMobile = useIsMobile();

  const status = task
    ? statusConfig[normalizeStatus(task.status) as keyof typeof statusConfig]
    : undefined;
  const StatusIcon = status?.icon ?? CircleDashedIcon;

  return (
    <Drawer
      open={open}
      onOpenChange={onOpenChange}
      swipeDirection={isMobile ? "down" : "right"}
    >
      <DrawerContent className="bg-background text-foreground data-[swipe-axis=x]:[--drawer-content-width:31rem]">
        {task && (
          <>
            <div className="shrink-0 px-5 pt-5 sm:px-6 sm:pt-6">
              <div className="rounded-xl bg-accent p-5 text-accent-foreground sm:p-6">
                <DrawerTitle className="text-balance text-lg leading-tight font-semibold tracking-tight sm:text-xl">
                  {task.title}
                </DrawerTitle>
              </div>
            </div>

            <div className="scroll-fade-y scrollbar-gutter-stable flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto p-5 sm:p-6">
              {task.description && (
                <section
                  className="flex flex-col gap-2"
                  aria-labelledby="task-description-heading"
                >
                  <h3
                    id="task-description-heading"
                    className="text-sm font-medium"
                  >
                    Description
                  </h3>
                  <DrawerDescription className="min-w-0 wrap-anywhere whitespace-pre-wrap text-sm leading-relaxed bg-input/50! p-3 rounded-xl!">
                    {task.description}
                  </DrawerDescription>
                </section>
              )}

              <section
                className="flex flex-col gap-3"
                aria-labelledby="task-properties-heading"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3
                    id="task-properties-heading"
                    className="text-sm font-medium"
                  >
                    The details
                  </h3>
                  <span className="text-sm text-muted-foreground">
                    At a glance
                  </span>
                </div>
                <dl className="overflow-hidden rounded-xl border bg-card text-card-foreground">
                  <div className="flex min-h-14 items-center justify-between gap-4 border-b px-4 py-3">
                    <dt className="flex items-center gap-3 text-muted-foreground">
                      <span className="flex size-8 items-center justify-center rounded-md bg-secondary">
                        <PriorityIcon
                          priority={task.priority}
                          size={16}
                          colored
                        />
                      </span>
                      Priority
                    </dt>
                    <dd className="text-right font-medium">
                      {label(task.priority)}
                    </dd>
                  </div>

                  <div className="flex min-h-14 items-center justify-between gap-4 border-b px-4 py-3">
                    <dt className="flex items-center gap-3 text-muted-foreground">
                      <span className="flex size-8 items-center justify-center rounded-md bg-secondary">
                        <StatusIcon
                          data-icon="inline-start"
                          aria-hidden="true"
                          className="size-4"
                        />
                      </span>
                      Status
                    </dt>
                    <dd className="text-right font-medium">
                      {label(task.status)}
                    </dd>
                  </div>

                  {task.category && (
                    <div className="flex min-h-14 items-center justify-between gap-4 border-b px-4 py-3">
                      <dt className="flex items-center gap-3 text-muted-foreground">
                        <span className="flex size-8 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
                          <TagIcon className="size-4" aria-hidden="true" />
                        </span>
                        Category
                      </dt>
                      <dd className="text-right font-medium">
                        {label(task.category)}
                      </dd>
                    </div>
                  )}

                  {task.due_date && (
                    <div className="flex min-h-14 items-center justify-between gap-4 border-b px-4 py-3">
                      <dt className="flex items-center gap-3 text-muted-foreground">
                        <span className="flex size-8 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
                          <CalendarDaysIcon
                            className="size-4"
                            aria-hidden="true"
                          />
                        </span>
                        Due date
                      </dt>
                      <dd className="text-right font-medium">
                        {formatDate(task.due_date)}
                      </dd>
                    </div>
                  )}

                  {assignee && (
                    <div className="flex min-h-14 items-center justify-between gap-4 px-4 py-3">
                      <dt className="flex items-center gap-3">
                        <CollaboratorAvatar
                          collaborator={assignee}
                          className="size-8 shrink-0 rounded-md overflow-hidden"
                        />
                        <span className="truncate">
                          {isSelf ? "You" : assignee.name}
                        </span>
                      </dt>
                      <dd className="flex min-w-0 items-center gap-2 text-right font-medium text-muted-foreground">
                        Assignee
                      </dd>
                    </div>
                  )}
                </dl>
              </section>
              <p className="flex items-center gap-2 text-xs text-muted-foreground">
                <CalendarPlusIcon className="size-3" aria-hidden="true" />
                Created {formatDate(task.created_at)}
              </p>
            </div>

            <DrawerFooter className="border-t p-5 sm:p-6">
              <DrawerClose
                render={<Button variant="secondary" className="rounded-lg" />}
              >
                Close details
              </DrawerClose>
            </DrawerFooter>
          </>
        )}
      </DrawerContent>
    </Drawer>
  );
}

/* -------------------------------------------------------------------------- */
/* Table                                                                      */
/* -------------------------------------------------------------------------- */

export function TasksTable() {
  const { projectId } = useParams();
  const storageKey = `tasks-order:${projectId}`;
  const preferencesKey = `tasks-preferences:${projectId}`;

  const { data: tasks = NO_TASKS, isPending, error } = useTasks();
  const deleteTask = useDeleteTask();

  function handleDelete(taskId: string) {
    deleteTask.mutate(taskId);
  }

  function handleEdit(task: Task) {
    // Placeholder: open your edit dialog or navigate to the edit page here.
    console.log("edit", task.id);
  }

  /* ------------------------------- assignees ------------------------------ */

  const { data: collaborators = [] } = useProjectCollaborators();
  const { data: me } = useMe();

  const collaboratorsById = React.useMemo(
    () =>
      new Map<string, Collaborator>(
        collaborators.map((c: Collaborator) => [c.id, c]),
      ),
    [collaborators],
  );

  function resolveAssignee(task: Task | null) {
    const assignee = task?.assignee
      ? (collaboratorsById.get(task.assignee) ?? null)
      : null;
    return { assignee, isSelf: !!assignee && assignee.id === me?.id };
  }

  /* ----------------------------- saved order ------------------------------ */

  // Saved order is read after mount so server and client render the same HTML.
  const order = useTasksTableStore((s) => s.order);
  const setOrder = useTasksTableStore((s) => s.setOrder);
  // Layout effect: apply the saved order before paint (no default-order flash).
  React.useLayoutEffect(() => {
    setOrder(readOrder(storageKey));
  }, [storageKey, setOrder]);

  // Tasks that aren't in the saved order (new ones) keep their incoming order
  // and land after the ones you've arranged; stale ids in storage are ignored.
  const orderedTasks = React.useMemo(() => {
    const rank = new Map(order.map((id, index) => [id, index]));
    return [...tasks].sort(
      (a, b) =>
        (rank.get(a.id) ?? order.length) - (rank.get(b.id) ?? order.length),
    );
  }, [tasks, order]);

  const taskIds = React.useMemo(
    () => orderedTasks.map((t) => t.id),
    [orderedTasks],
  );

  /* -------------------------------- sorting ------------------------------- */

  const sortBy = useTasksTableStore((s) => s.sortBy);
  const sortDirection = useTasksTableStore((s) => s.sortDirection);
  const setSortBy = useTasksTableStore((s) => s.setSortBy);
  const toggleSortDirection = useTasksTableStore((s) => s.toggleSortDirection);
  const isSorted = sortBy !== "manual";

  const sortedTasks = React.useMemo(
    () => sortTasks(orderedTasks, sortBy, sortDirection),
    [orderedTasks, sortBy, sortDirection],
  );

  const sortedIds = React.useMemo(
    () => sortedTasks.map((t) => t.id),
    [sortedTasks],
  );

  /* ------------------------------- selection ------------------------------ */

  const selectedIds = useTasksTableStore((s) => s.selectedIds);
  const setRowSelected = useTasksTableStore((s) => s.setRowSelected);
  const setSelectedIds = useTasksTableStore((s) => s.setSelectedIds);

  const selectedCount = tasks.filter((t: Task) => selectedIds.has(t.id)).length;
  const allSelected =
    sortedTasks.length > 0 && sortedTasks.every((t) => selectedIds.has(t.id));
  const someSelected = sortedTasks.some((t) => selectedIds.has(t.id));

  function setAllSelected(checked: boolean) {
    setSelectedIds(checked ? sortedIds : []);
  }

  /* --------------------------- column visibility -------------------------- */

  const columnVisibility = useTasksTableStore((s) => s.columnVisibility);
  const setColumnVisible = useTasksTableStore((s) => s.setColumnVisible);
  const loadedPreferencesKey = useTasksTableStore(
    (s) => s.loadedPreferencesKey,
  );

  // Load preferences after mount to avoid reading localStorage during SSR.
  // Layout effect so saved columns/sort apply before paint (no flash of
  // defaults). The key guard prevents the previous project's settings being
  // written into the next project's storage while its preferences load.
  React.useLayoutEffect(() => {
    const { resetPreferencesKey, loadPreferences } =
      useTasksTableStore.getState();
    resetPreferencesKey();
    loadPreferences(preferencesKey, readTablePreferences(preferencesKey));
  }, [preferencesKey]);

  React.useEffect(() => {
    if (loadedPreferencesKey !== preferencesKey) return;

    writeTablePreferences(preferencesKey, {
      columnVisibility,
      sortBy,
      sortDirection,
    });
  }, [
    preferencesKey,
    loadedPreferencesKey,
    columnVisibility,
    sortBy,
    sortDirection,
  ]);

  const visibleColumns = COLUMNS.filter(
    (c) => columnVisibility[c.id] !== false,
  ).map((c) => c.id);

  /* ------------------------------ drag and drop --------------------------- */

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  // Works on the full list, so the saved order stays correct.
  function handleDragEnd({ active, over }: DragEndEvent) {
    if (!over || active.id === over.id) return;
    const next = arrayMove(
      taskIds,
      taskIds.indexOf(active.id as string),
      taskIds.indexOf(over.id as string),
    );
    setOrder(next);
    writeOrder(storageKey, next);
  }

  /* --------------------------------- drawer ------------------------------- */

  // `viewedTask` stays set while the drawer animates closed.
  // The store is global, so start clean on every mount, like component state.
  React.useEffect(() => () => useTasksTableStore.getState().reset(), []);

  const viewedTask = useTasksTableStore((s) => s.viewedTask);
  const drawerOpen = useTasksTableStore((s) => s.drawerOpen);
  const setDrawerOpen = useTasksTableStore((s) => s.setDrawerOpen);
  const handleView = useTasksTableStore((s) => s.viewTask);

  const viewed = resolveAssignee(viewedTask);

  const sortableId = React.useId();

  return (
    <div className="flex h-full min-h-0 w-full flex-col justify-start gap-4 pb-3 select-none">
      {/* Toolbar */}
      <div className="flex shrink-0 items-center justify-between gap-2 px-4 sm:px-5 md:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <Label htmlFor="sort-by" className="sr-only">
            Sort by
          </Label>
          <Select
            value={sortBy}
            onValueChange={(value) => {
              // Sorting by priority also flips to most-urgent-first (see store)
              setSortBy((value ?? "manual") as SortBy);
            }}
            items={SORT_ITEMS}
          >
            <SelectTrigger className="w-fit border rounded-md" id="sort-by">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {SORT_ITEMS.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            size="icon"
            className="size-8 border rounded-md"
            disabled={!isSorted}
            onClick={toggleSortDirection}
          >
            {sortDirection === "asc" ? (
              <ArrowUpNarrowWideIcon />
            ) : (
              <ArrowDownWideNarrowIcon />
            )}
            <span className="sr-only">
              {sortDirection === "asc"
                ? "Ascending, switch to descending"
                : "Descending, switch to ascending"}
            </span>
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="outline" className="rounded-md" />}
              className="border"
            >
              <Columns3Icon data-icon="inline-start" />
              <span className="hidden sm:inline">Columns</span>
              <ChevronDownIcon data-icon="inline-end" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-32 rounded-md">
              {COLUMNS.filter((c) => c.canHide).map((c) => (
                <DropdownMenuCheckboxItem
                  key={c.id}
                  checked={columnVisibility[c.id] !== false}
                  onCheckedChange={(value) => setColumnVisible(c.id, !!value)}
                >
                  {c.header}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <AddTaskForm />
        </div>
      </div>

      {/* Table: content-sized, grows with tasks, never passes the parent */}
      <div className="flex max-h-full min-h-0 flex-col px-4 sm:px-5 md:px-6 lg:px-8">
        <div className="flex max-h-full min-h-0 flex-col border rounded-2xl overflow-hidden">
          {/* Header: its own block, it never scrolls vertically */}
          <div className="scrollbar-gutter-stable shrink-0 overflow-y-hidden border-b bg-muted">
            <Table className="table-fixed">
              <ColGroup columns={visibleColumns} />
              <TableHeader className="[&_tr]:border-b-0">
                <TableRow className="hover:bg-transparent">
                  <TableHead />
                  <TableHead>
                    <div className="flex items-center justify-center">
                      <Checkbox
                        checked={allSelected}
                        indeterminate={someSelected && !allSelected}
                        onCheckedChange={(value) => setAllSelected(!!value)}
                        aria-label="Select all"
                        className="rounded-md"
                      />
                    </div>
                  </TableHead>
                  {COLUMNS.filter((c) => visibleColumns.includes(c.id)).map(
                    (c) => (
                      <TableHead key={c.id}>{c.header}</TableHead>
                    ),
                  )}
                  <TableHead />
                </TableRow>
              </TableHeader>
            </Table>
          </div>

          {/* Body: the only part that scrolls */}
          <div className="scroll-fade-y scrollbar-gutter-stable min-h-0 overflow-y-auto">
            <DndContext
              id={sortableId}
              sensors={sensors}
              collisionDetection={closestCenter}
              modifiers={[restrictToVerticalAxis]}
              onDragEnd={handleDragEnd}
            >
              <Table className="table-fixed">
                <ColGroup columns={visibleColumns} />
                <TableBody>
                  {sortedTasks.length ? (
                    <SortableContext
                      items={sortedIds}
                      strategy={verticalListSortingStrategy}
                    >
                      {sortedTasks.map((task) => {
                        const { assignee, isSelf } = resolveAssignee(task);

                        return (
                          <TaskRow
                            key={task.id}
                            task={task}
                            assignee={assignee}
                            isSelf={isSelf}
                            columns={visibleColumns}
                            isSelected={selectedIds.has(task.id)}
                            dragDisabled={isSorted}
                            onSelectedChange={(checked) =>
                              setRowSelected(task.id, checked)
                            }
                            onView={handleView}
                            onEdit={handleEdit}
                            onDelete={() => handleDelete(task.id)}
                          />
                        );
                      })}
                    </SortableContext>
                  ) : (
                    <TableRow>
                      <TableCell
                        colSpan={visibleColumns.length + 3}
                        className="h-24 text-center"
                      >
                        {isPending ? (
                          "Loading tasks…"
                        ) : error ? (
                          <span className="text-destructive">
                            {error.message}
                          </span>
                        ) : (
                          "No tasks yet."
                        )}
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </DndContext>
          </div>
        </div>
      </div>

      <div className="shrink-0 px-5 text-sm text-muted-foreground lg:px-10">
        {selectedCount} of {tasks.length} row(s) selected.
      </div>

      <TaskDrawer
        task={viewedTask}
        assignee={viewed.assignee}
        isSelf={viewed.isSelf}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
      />
    </div>
  );
}
