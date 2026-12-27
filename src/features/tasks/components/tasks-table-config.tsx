export type ColumnId =
  | "title"
  | "status"
  | "priority"
  | "category"
  | "due_date"
  | "assignee";

export const COLUMNS: {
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
export const DRAG_COL_REM = 3;
export const SELECT_COL_REM = 3;
export const ACTIONS_COL_REM = 3;

export function ColGroup({ columns }: { columns: ColumnId[] }) {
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
