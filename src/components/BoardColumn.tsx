import TaskCard from "@/components/TaskCard"
import type { Column } from "@/types/column"
import TaskCreateDialog from "@/components/TaskCreateDialog"
import { useDroppable } from "@dnd-kit/react"

interface BoardColumnProps {
  column: Column
  boardId: string
}

export default function BoardColumn({ column, boardId }: BoardColumnProps) {
  const { ref, isDropTarget } = useDroppable({
    id: column.id,
  })

  return (
    <>
      <div
        ref={ref}
        className={`flex flex-col rounded-lg border bg-card text-card-foreground shadow-sm transition-colors sm:min-w-auto ${
          isDropTarget ? "border-blue-500 bg-blue-50" : ""
        }`}
      >
        <div className="flex items-center justify-between border-b px-2 py-3">
          <h2>
            {column.title}{" "}
            <span className="text-sm font-light">{column.tasks.length}</span>
          </h2>
          <TaskCreateDialog boardId={boardId} columnId={column.id} />
        </div>
        <div>
          {column.tasks.length > 0 ? (
            <div className="flex flex-col gap-2 p-3">
              {column.tasks.map((currentTask) => (
                <TaskCard
                  key={currentTask.id}
                  task={currentTask}
                  boardId={boardId}
                  columnId={column.id}
                />
              ))}
            </div>
          ) : (
            <p className="p-7 text-center text-sm">Keine Tasks vorhanden</p>
          )}
        </div>
      </div>
    </>
  )
}
