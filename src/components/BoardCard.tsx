import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover"
import { Trash, Dot } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card" // Importiert die wiederverwendbaren shadcn/ui-Komponenten
import type { Board } from "@/types/board" // Importiert ausschließlich das TypeScript-Interface Board - Dadurch kennt TypeScript die Datenstruktur eines Boards.
import { Link } from "react-router-dom" // Ermöglicht die Navigation zwischen den Seiten, ohne die gesamte Webseite neu zu laden.
import { useBoards } from "@/context/BoardContext" // Importiert den selbst erstellten Custom Hook, über den auf den BoardContext zugegriffen wird.
import { Popover as PopoverPrimitive } from "radix-ui"
import { deleteBoard } from "@/lib/boardApi"

interface BoardCardProps {
  // Interface für die Props, die an die BoardCard-Komponente übergeben werden. In diesem Fall wird ein einzelnes Board-Objekt erwartet wobei die Eigenschaften des Boards in der Board.ts definiert wurden.
  board: Board
}
// BoardCardProps: Name des Interfaces; board: Name der erwarteten Property; Board: Datentyp der Property, der dem Board-Interface entspricht, das in der Board.ts definiert wurde.

export default function BoardCard({ board }: BoardCardProps) {
  // {board}: Destructuring der Props, sodass direkt auf die board-Property zugegriffen werden kann. BoardCardProps: Typisierung der Props, die an die Komponente übergeben werden. Das Board kommt dann von BoardOverview.tsx.
  const { dispatch } = useBoards()

  async function handleDeleteBoard() {
    try {
      await deleteBoard(board.id) // Löscht das Board in der Datenbank
      dispatch({ type: "DELETE_BOARD", boardId: board.id })
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <Card className="gap-2 rounded-lg py-4 shadow-sm transition-shadow hover:shadow-md">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-semibold">
          <Link
            to={`/devboard/boards/${board.id}`}
            className="hover:text-blue-500 hover:underline"
          >
            {board.title}
          </Link>
        </CardTitle>

        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              type="button"
              aria-label="Board löschen"
              className="hover:text-red-500"
            >
              <Trash size={16} />
            </Button>
          </PopoverTrigger>
          <PopoverContent side="bottom" align="end" className="w-auto p-3">
            <p className="mb-2 text-sm">Board löschen?</p>
            <div className="flex gap-2">
              <Button
                variant="destructive"
                size="sm"
                onClick={handleDeleteBoard}
              >
                Löschen
              </Button>
              <PopoverPrimitive.Close asChild>
                <Button variant="outline">Abbrechen</Button>
              </PopoverPrimitive.Close>
            </div>
          </PopoverContent>
        </Popover>
      </CardHeader>

      <CardContent className="flex items-center text-xs font-light text-muted-foreground">
        {board.columns.length} Spalten <Dot size={12} />{" "}
        {board.columns.reduce(
          (total, column) => total + column.tasks.length,
          0
        )}{" "}
        Tasks
      </CardContent>
    </Card>
  )
}
