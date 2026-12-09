import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Task } from "@/types/task"
import { useState } from "react"
import { useBoards } from "@/context/BoardContext"
import { useUser } from "@/context/UserContext"
import { updateTask } from "@/lib/boardApi"

interface TaskEditDialogProps {
  task: Task
  boardId: string
  columnId: string
}

export default function TaskEditDialog({
  task,
  boardId,
  columnId,
}: TaskEditDialogProps) {
  const { dispatch } = useBoards()
  const { user } = useUser()

  const currentAssignedUser =
    user && task.assignedUser === user.id ? user.id : "niemand"

  const [taskTitle, setTaskTitle] = useState(task.title)
  const [description, setDescription] = useState(task.description)
  const [assignedUser, setAssignedUser] = useState(currentAssignedUser)
  const [dueDate, setDueDate] = useState(task.dueDate ?? "")

  async function handleUpdateTask() {
    const updatedTask: Task = {
      ...task,
      title: taskTitle,
      description: description,
      assignedUser: assignedUser,
      dueDate: dueDate,
    }

    try {
      await updateTask(updatedTask)
      dispatch({
        type: "UPDATE_TASK",
        boardId: boardId,
        columnId: columnId,
        task: updatedTask,
      })
    } catch (error) {
      console.error(error)
    }
  }

  function resetForm() {
    setTaskTitle(task.title)
    setDescription(task.description)
    setAssignedUser(currentAssignedUser)
    setDueDate(task.dueDate ?? "")
  }

  return (
    <Dialog
      onOpenChange={(isOpen) => {
        if (isOpen) {
          resetForm()
        }
      }}
    >
      <DialogTrigger asChild>
        <button
          type="button"
          className="cursor-pointer text-left text-sm font-semibold hover:text-blue-500 hover:underline"
        >
          {task.title}
        </button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Task bearbeiten</DialogTitle>
          <DialogDescription>
            Bearbeite die Informationen deiner Aufgabe.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="title">Titel</Label>
            <Input
              id="title"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="description">Beschreibung</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="assignedUser">Zugewiesen an</Label>

            <Select value={assignedUser} onValueChange={setAssignedUser}>
              <SelectTrigger id="assignedUser" className="w-full">
                <SelectValue placeholder="Nutzer auswählen" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="niemand">Niemand</SelectItem>

                {user && (
                  <SelectItem value={user.id}>{user.username}</SelectItem>
                )}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="dueDate">Deadline</Label>
            <Input
              id="dueDate"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Abbrechen</Button>
          </DialogClose>

          <DialogClose asChild>
            <Button
              onClick={handleUpdateTask}
              disabled={!taskTitle.trim()}
              className="bg-blue-300 text-primary hover:bg-blue-400"
            >
              Speichern
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
