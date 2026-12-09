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
import { createBoard } from "@/lib/boardApi"
import type { Board } from "@/types/board"

export default function BoardCreateDialog() {
  const [boardTitle, setBoardTitle] = useState("")
  const { dispatch } = useBoards()

  async function handleCreateBoard() {
  // async, weil wir auf die Datenbank warten (await)
  try {
    const { board, columns } = await createBoard(boardTitle)

    const newBoard: Board = {
      id: board.id,
      title: board.title,
      columns: columns.map((column) => ({
        id: column.id,
        title: column.title,
        tasks: [], // neue Spalten haben noch keine Tasks
      })),
    }

    dispatch({ type: "CREATE_BOARD", board: newBoard })
    setBoardTitle("")
  } catch (error) {
    console.error(error) // Fehler sichtbar machen, statt dass nichts passiert
  }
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

