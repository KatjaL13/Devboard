import type { Tables } from "@/types/supabase"
import type { Board } from "@/types/board"

type BoardWithRelations = Tables<"boards"> & {
  column: (Tables<"column"> & { task: Tables<"task">[] })[]
}

export function mapBoards(rows: BoardWithRelations[]): Board[] {
  return rows.map((board) => ({
    id: board.id,
    title: board.title,
    columns: board.column.map((column) => ({
      id: column.id,
      title: column.title,
      tasks: column.task.map((task) => ({
        id: task.id,
        title: task.title,
        description: task.description ?? "", // null wird zu ""
        assignedUser: task.assignedUser ?? "", // null wird zu ""
        dueDate: task.dueDate ?? undefined, // null wird zu undefined
        completedAt: task.completedAt ?? undefined, // null wird zu undefined    
      })),
    })),
  }))
}