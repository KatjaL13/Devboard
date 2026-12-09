import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Plus } from "lucide-react"
import { useBoards } from "@/context/BoardContext"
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
import { useUser } from "@/context/UserContext"
import { createTask } from "@/lib/boardApi"

interface TaskCreateDialogProps {
  boardId: string
  columnId: string
}

export default function TaskCreateDialog({
  boardId,
  columnId,
}: TaskCreateDialogProps) {
  const [taskTitle, setTaskTitle] = useState("")
  const [description, setDescription] = useState("")
  const [assignedUser, setAssignedUser] = useState("niemand")
  const [dueDate, setDueDate] = useState("")
  const { boards, dispatch } = useBoards()
  const { user } = useUser()

  async function handleCreateTask() {
    const board = boards.find((currentBoard) => currentBoard.id === boardId)
    const column = board?.columns.find(
      (currentColumn) => currentColumn.id === columnId
    )
   
    try {
      const newTask = await createTask(
        columnId,
        taskTitle,
        description,
        assignedUser,
        dueDate,
        column?.title === "Done"
          ? new Date().toLocaleDateString("sv-SE")
          : undefined
      )
      // Die Datenbank legt den Task an und gibt ihn mit echter ID zurück.

      dispatch({
        type: "CREATE_TASK",
        boardId: boardId,
        columnId: columnId,
        task: newTask,
      })
    } catch (error) {
      console.error(error)
    }
  }

  const today = new Date().toLocaleDateString("sv-SE")

  // Eingabefelder zurücksetzen
  function resetForm() {
    setTaskTitle("")
    setDescription("")
    setAssignedUser("niemand")
    setDueDate("")
  }

  return (
    <Dialog
      onOpenChange={(isOpen) => {
        if (!isOpen) {
          resetForm()
        }
      }}
    >
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="hover:bg-blue-100">
          <Plus size={16} />
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Neue Task erstellen</DialogTitle>
          <DialogDescription>
            Erstelle eine neue Aufgabe für diese Spalte.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="title">Titel</Label>
            <Input
              id="title"
              placeholder="Task-Titel"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="description">Beschreibung</Label>
            <Textarea
              id="description"
              placeholder="Was soll erledigt werden?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="assignedUser">Zugewiesen an</Label>

            <Select value={assignedUser} onValueChange={setAssignedUser}>
              <SelectTrigger id="assignedUser" className="w-full">
                <SelectValue />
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
              min={today}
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
              onClick={handleCreateTask}
              disabled={
                !taskTitle.trim() || (dueDate !== "" && dueDate < today)
              }
              className="bg-blue-300 text-primary hover:bg-blue-400"
            >
              Erstellen
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
