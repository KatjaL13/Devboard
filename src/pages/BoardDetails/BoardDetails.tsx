import BoardColumn from "@/components/BoardColumn"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { Link } from "react-router-dom"
import { useParams } from "react-router-dom"
import { useBoards } from "@/context/BoardContext"
import BoardTitleEdit from "@/components/BoardTitleEdit"
import { DragDropProvider, type DragEndEvent } from "@dnd-kit/react"
import { moveTask } from "@/lib/boardApi"

export default function BoardDetails() {
  const { boardId } = useParams()
  const { boards, dispatch } = useBoards()

  const board = boards.find((currentBoard) => currentBoard.id === boardId)

  if (!board) {
    return <p>Board nicht gefunden.</p>
  }

  async function handleDragEnd(event: DragEndEvent) {
    const { source, target } = event.operation

    if (event.canceled || !source || !target || !boardId) {
      return
    }

    const taskId = source.id
    const sourceColumnId = source.data.columnId
    const targetColumnId = target.id

    if (
      typeof taskId !== "string" ||
      typeof sourceColumnId !== "string" ||
      typeof targetColumnId !== "string"
    ) {
      return
    }

    if (sourceColumnId === targetColumnId) {
      return
    }

    const targetColumn = board?.columns.find(
      (currentColumn) => currentColumn.id === targetColumnId
    )
    // board haben wir oben in der Komponente schon gefunden.

    const completedAt = new Date().toLocaleDateString("sv-SE")

    try {
      await moveTask(
        taskId,
        targetColumnId,
        targetColumn?.title === "Done" ? completedAt : undefined
      )
      // 1. Datenbank: nur "Done" bekommt ein Datum

      dispatch({
        type: "MOVE_TASK",
        boardId: boardId,
        taskId: taskId,
        sourceColumnId: sourceColumnId,
        targetColumnId: targetColumnId,
        completedAt: completedAt,
      })
      // 2. Anzeige, der Reducer macht das wie bisher
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div>
      {" "}
      {/* Header mit Zurück-Button */}
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          asChild
          className="hover:bg-blue-100"
        >
          <Link to="/devboard/boards" aria-label="Zurück zur Übersicht">
            <ArrowLeft />
          </Link>
        </Button>
        <BoardTitleEdit board={board} />
      </div>
      <DragDropProvider onDragEnd={handleDragEnd}>
        {" "}
        {/* ich übergebe die Funktion, damit dnd-kit sie beim Beenden des Ziehvorgangs aufrufen und das Event übergeben kann. Mit handleDragEnd() (also mit KLammern) würde die Funktion hingegen sofort aufgerufen werden. */}
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {board.columns.map((currentColumn) => (
            <BoardColumn
              key={currentColumn.id}
              column={currentColumn}
              boardId={board.id}
            />
          ))}
        </div>
      </DragDropProvider>
    </div>
  )
}

// <DragDropProvider onDragEnd={(event) => {console.log(event)}}> --> so kann ich vorher das Objekt anschauen und herausfinden was ich brauche
// drei Methoden merken: Dokumentation lesen, TypeScript-Autovervollständigung nutzen und Objekte mit console.log() untersuchen.
