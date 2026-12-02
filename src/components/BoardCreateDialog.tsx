import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus } from "lucide-react"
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
import { useState } from "react"
import { useBoards } from "@/context/BoardContext"

export default function BoardCreateDialog() {
  const [boardTitle, setBoardTitle] = useState("")
  const { dispatch } = useBoards()

  function handleCreateBoard() {
    const newBoard = {
      id: crypto.randomUUID(),
      title: boardTitle,
      columns: [
        { id: crypto.randomUUID(), title: "To Do", tasks: [] },
        { id: crypto.randomUUID(), title: "In Progress", tasks: [] },
        { id: crypto.randomUUID(), title: "Done", tasks: [] },
      ],
    }

    dispatch({ type: "CREATE_BOARD", board: newBoard })

    setBoardTitle("")
  }
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          type="button"
          className="bg-blue-300 p-5 text-xs text-primary transition-colors duration-200 hover:bg-blue-400"
        >
          <Plus />
          Neues Board
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Neues Board erstellen</DialogTitle>
          <DialogDescription>
            Gib dem Board einen Namen. Es werden automatisch drei Spalten
            angelegt (To Do, In Progress, Done).
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Input
              id="title"
              placeholder="Board-Name"
              value={boardTitle}
              onChange={(e) => setBoardTitle(e.target.value)}
            />
          </div>
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Abbrechen</Button>
          </DialogClose>

          <DialogClose asChild>
            <Button onClick={handleCreateBoard} disabled={!boardTitle.trim()} className="bg-blue-300 text-primary hover:bg-blue-400">
              Erstellen
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

