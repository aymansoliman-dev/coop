import { Skeleton } from "@/shared/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table";
import {
  ColGroup,
  COLUMNS,
  type ColumnId,
} from "@/features/tasks/components/tasks-table-config";

const TITLE_WIDTHS = ["w-2/3", "w-1/2", "w-3/4", "w-3/5", "w-2/5"];

function CellSkeleton({ id, rowIndex }: { id: ColumnId; rowIndex: number }) {
  switch (id) {
    case "title":
      return (
        <div className="flex h-8 items-center">
          <Skeleton
            className={`h-4 rounded-sm ${TITLE_WIDTHS[rowIndex % TITLE_WIDTHS.length]}`}
          />
        </div>
      );
    case "status":
    case "priority":
    case "category":
      return <Skeleton className="h-5 w-6 rounded-md lg:w-24" />;
    case "due_date":
      return <Skeleton className="h-4 w-16 rounded-sm" />;
    case "assignee":
      return (
        <div className="flex min-w-0 items-center gap-2">
          <Skeleton className="size-6 shrink-0 rounded-lg" />
          <Skeleton className="hidden h-4 w-24 rounded-sm lg:block" />
        </div>
      );
  }
}

export function TaskRowsSkeleton({
  columns,
  rows = 5,
}: {
  columns: ColumnId[];
  rows?: number;
}) {
  return (
    <>
      {Array.from({ length: rows }, (_, rowIndex) => (
        <TableRow
          key={rowIndex}
          aria-hidden="true"
          className="hover:bg-transparent"
        >
          <TableCell>
            <div className="flex size-7 items-center justify-center">
              <Skeleton className="size-3 rounded-sm" />
            </div>
          </TableCell>
          <TableCell>
            <div className="flex items-center justify-center">
              <Skeleton className="size-4 rounded-md" />
            </div>
          </TableCell>
          {columns.map((id) => (
            <TableCell key={id}>
              <CellSkeleton id={id} rowIndex={rowIndex} />
            </TableCell>
          ))}
          <TableCell>
            <div className="flex size-8 items-center justify-center">
              <Skeleton className="size-4 rounded-sm" />
            </div>
          </TableCell>
        </TableRow>
      ))}
    </>
  );
}

export function TasksTableSkeleton() {
  const visibleColumns = COLUMNS.map((column) => column.id);

  return (
    <div
      role="status"
      aria-label="Loading tasks"
      className="flex h-full min-h-0 w-full flex-col justify-start gap-4 pb-3 select-none"
    >
      <span className="sr-only">Loading tasks…</span>

      {/* Toolbar */}
      <div
        aria-hidden="true"
        className="flex shrink-0 items-center justify-between gap-2 px-4 sm:px-5 md:px-6 lg:px-8"
      >
        <div className="flex items-center gap-2">
          <Skeleton className="h-8 w-40 rounded-md" />
          <Skeleton className="size-8 rounded-md" />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="h-8 w-28 rounded-md" />
          <Skeleton className="h-8 w-32 rounded-md" />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="flex max-h-full min-h-0 flex-col px-4 sm:px-5 md:px-6 lg:px-8"
      >
        <div className="flex max-h-full min-h-0 flex-col overflow-hidden rounded-2xl border">
          <div className="shrink-0 overflow-hidden border-b bg-muted">
            <Table className="table-fixed">
              <ColGroup columns={visibleColumns} />
              <TableHeader className="[&_tr]:border-b-0">
                <TableRow className="hover:bg-transparent">
                  <TableHead />
                  <TableHead>
                    <div className="flex items-center justify-center">
                      <Skeleton className="size-4 rounded-md" />
                    </div>
                  </TableHead>
                  {COLUMNS.map((column) => (
                    <TableHead key={column.id}>
                      <Skeleton className="h-4 w-14 rounded-sm" />
                    </TableHead>
                  ))}
                  <TableHead />
                </TableRow>
              </TableHeader>
            </Table>
          </div>

          <div className="scrollbar-gutter-stable min-h-0 overflow-hidden">
            <Table className="table-fixed">
              <ColGroup columns={visibleColumns} />
              <TableBody>
                <TaskRowsSkeleton columns={visibleColumns} />
              </TableBody>
            </Table>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="shrink-0 px-5 text-sm text-muted-foreground lg:px-10"
      >
        <Skeleton className="h-4 w-40 rounded-sm" />
      </div>
    </div>
  );
}
