import { Button } from "@/components/ui/button"
import TaskEditDialog from "@/components/TaskEditDialog"
import {
  GripVertical,
  Trash,
  CircleUserRound,
  Calendar,
  CalendarCheck,
} from "lucide-react"
import type { Task } from "@/types/task"
import { useBoards } from "@/context/BoardContext"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Popover as PopoverPrimitive } from "radix-ui"
import { useDraggable } from "@dnd-kit/react"
import { useUser } from "@/context/UserContext"
import { deleteTask } from "@/lib/boardApi"

interface TaskCardProps {
  task: Task
  boardId: string
  columnId: string
}

export default function TaskCard({ task, boardId, columnId }: TaskCardProps) {
  const { dispatch } = useBoards()
  const { user } = useUser()

  const { ref, handleRef } = useDraggable({
    id: task.id,
    data: {
      columnId: columnId,
    },
  })

  async function handleDeleteTask() {
    try {
      await deleteTask(task)
      dispatch({
        type: "DELETE_TASK",
        boardId: boardId,
        columnId: columnId,
        taskId: task.id,
      })
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div
      ref={ref}
      className="rounded-lg border bg-card p-3 text-card-foreground shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="flex items-start gap-2">
        <button
          ref={handleRef}
          type="button"
          aria-label="Task verschieben"
          className="mt-1 cursor-grab touch-none text-muted-foreground active:cursor-grabbing"
        >
          <GripVertical size={18} />
        </button>

        <div className="flex-1">
          <div className="flex items-center justify-between">
            <TaskEditDialog task={task} boardId={boardId} columnId={columnId} />

            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  type="button"
                  aria-label="Task löschen"
                  className="hover:text-red-500"
                >
                  <Trash size={16} />
                </Button>
              </PopoverTrigger>

              <PopoverContent className="w-64">
                <p className="mb-4 text-sm">
                  Möchtest du diesen Task wirklich löschen?
                </p>

                <div className="flex justify-end gap-2">
                  <PopoverPrimitive.Close asChild>
                    <Button variant="outline">Abbrechen</Button>
                  </PopoverPrimitive.Close>

                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={handleDeleteTask}
                  >
                    Löschen
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          </div>

          <div className="flex flex-col gap-2 text-xs text-muted-foreground">
            <p>{task.description}</p>

            <div className="flex items-center gap-1">
              <CircleUserRound size={14} />
              <span>
                {user && task.assignedUser === user.id
                  ? user.username
                  : "Niemand"}
              </span>
            </div>

            {task.dueDate && (
              <span className="flex items-center gap-1">
                <Calendar size={14} />
                {task.dueDate}
              </span>
            )}
            {task.completedAt && (
              <span className="flex items-center gap-1 text-green-600">
                <CalendarCheck size={14} />
                {task.completedAt}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
