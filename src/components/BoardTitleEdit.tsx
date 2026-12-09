import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Pencil, Check, X } from "lucide-react"
import type { Board } from "@/types/board"
import { useBoards } from "@/context/BoardContext"
import { updateBoardTitle } from "@/lib/boardApi"


interface BoardTitleEditProps {
  board: Board
}

export default function BoardTitleEdit({ board }: BoardTitleEditProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [boardTitle, setBoardTitle] = useState(board.title)
  const { dispatch } = useBoards()

    async function handleSaveTitle() {
    try {
      await updateBoardTitle(board.id, boardTitle)
      // 1. Erst in der Datenbank ändern und warten

      dispatch({
        type: "UPDATE_BOARD_TITLE",
        title: boardTitle,
        boardId: board.id,
      })
      // 2. Dann die Anzeige in der App aktualisieren

      setIsEditing(false)
      // 3. Bearbeitungsmodus beenden
    } catch (error) {
      console.error(error) // Fehler sichtbar machen, statt dass nichts passiert
    }
  }

  function handleCancelEdit() {
    setBoardTitle(board.title)
    setIsEditing(false)
  }

  return (
    <div className="flex items-center gap-2">
      {isEditing ? (
        <>
          <Input
            value={boardTitle}
            onChange={(e) => setBoardTitle(e.target.value)}
            autoFocus
          />

          <Button
            variant="ghost"
            size="icon"
            onClick={handleSaveTitle}
            disabled={!boardTitle.trim()}
            className="hover:bg-blue-100"
          >
            <Check />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={handleCancelEdit}
            className="hover:bg-blue-100"
          >
            <X />
          </Button>
        </>
      ) : (
        <>
          <h1 className="text-2xl font-bold">{board.title}</h1>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsEditing(true)}
            className="hover:bg-blue-100"
          >
            <Pencil />
          </Button>
        </>
      )}
    </div>
  )
}
