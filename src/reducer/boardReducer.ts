import type { Board } from "@/types/board"
import type { Task } from "@/types/task"

export type BoardAction =
  | { type: "CREATE_BOARD"; board: Board }
  | { type: "SET_BOARDS"; boards: Board[] }
  | { type: "DELETE_BOARD"; boardId: string }
  | { type: "UPDATE_BOARD_TITLE"; boardId: string; title: string }
  | { type: "CREATE_TASK"; boardId: string; columnId: string; task: Task }
  | { type: "DELETE_TASK"; boardId: string; columnId: string; taskId: string }
  | { type: "UPDATE_TASK"; boardId: string; columnId: string; task: Task }
  | {
      type: "MOVE_TASK"
      boardId: string
      taskId: string
      sourceColumnId: string
      targetColumnId: string
      completedAt: string
    }

export function boardReducer(boards: Board[], action: BoardAction): Board[] {
  // (	Aktueller Board-State: auszuführende Aktion): Rückgabetyp der Funktion )
  switch (
    action.type // mit switch (action.type) wird geprüft, welche Aktion ausgeführt werden soll.
  ) {
    case "CREATE_BOARD":
      return [...boards, action.board]

    case "SET_BOARDS":
      return action.boards  

    case "DELETE_BOARD":
      return boards.filter((currentBoard) => currentBoard.id !== action.boardId)

    case "UPDATE_BOARD_TITLE":
      return boards.map((currentBoard) =>
        currentBoard.id === action.boardId // action.boardId = boardId
          ? { ...currentBoard, title: action.title }
          : currentBoard
      )

    case "CREATE_TASK":
      return boards.map((currentBoard) =>
        currentBoard.id === action.boardId
          ? {
              ...currentBoard,
              columns: currentBoard.columns.map((currentColumn) =>
                currentColumn.id === action.columnId // action.columnId = columnID
                  ? {
                      ...currentColumn,
                      tasks: [...currentColumn.tasks, action.task], // action.task = newTask beim Erstellen der Task
                    }
                  : currentColumn
              ),
            }
          : currentBoard
      )

    case "DELETE_TASK":
      return boards.map((currentBoard) =>
        currentBoard.id === action.boardId
          ? {
              ...currentBoard,
              columns: currentBoard.columns.map((currentColumn) =>
                currentColumn.id === action.columnId
                  ? {
                      ...currentColumn,
                      tasks: currentColumn.tasks.filter(
                        (currentTask) => currentTask.id !== action.taskId // action.taskId = taskId beim Löschen der Task
                      ),
                    }
                  : currentColumn
              ),
            }
          : currentBoard
      )

    case "UPDATE_TASK":
      return boards.map((currentBoard) =>
        currentBoard.id === action.boardId
          ? {
              ...currentBoard,
              columns: currentBoard.columns.map((currentColumn) =>
                currentColumn.id === action.columnId
                  ? {
                      ...currentColumn,
                      tasks: currentColumn.tasks.map((currentTask) =>
                        currentTask.id === action.task.id
                          ? action.task // action.task = newTask beim Updaten der Task
                          : currentTask
                      ),
                    }
                  : currentColumn
              ),
            }
          : currentBoard
      )

    case "MOVE_TASK":
      return boards.map((currentBoard) => {
        if (currentBoard.id !== action.boardId) {
          return currentBoard
        }

        if (action.sourceColumnId === action.targetColumnId) {
          return currentBoard
        }

        const sourceColumn = currentBoard.columns.find(
          (currentColumn) => currentColumn.id === action.sourceColumnId
        )

        const targetColumn = currentBoard.columns.find(
          (currentColumn) => currentColumn.id === action.targetColumnId
        )

        const taskToMove = sourceColumn?.tasks.find(
          (currentTask) => currentTask.id === action.taskId
        )

        if (!taskToMove || !targetColumn) {
          return currentBoard
        }

        const updatedTask = {
          ...taskToMove,
          completedAt:
            targetColumn.title === "Done" ? action.completedAt : undefined,
        }

        return {
          // was reducer nun macht: Das passende Board finden. Quell- und Zielspalte ermitteln. Den zu verschiebenden Task finden. Das Erledigungsdatum setzen oder zurücksetzen. Den Task aus der Quellspalte entfernen. Den Task zur Zielspalte hinzufügen.
          ...currentBoard,
          columns: currentBoard.columns.map((currentColumn) => {
            if (currentColumn.id === action.sourceColumnId) {
              return {
                ...currentColumn,
                tasks: currentColumn.tasks.filter(
                  (currentTask) => currentTask.id !== action.taskId
                ),
              }
            }

            if (currentColumn.id === action.targetColumnId) {
              return {
                ...currentColumn,
                tasks: [...currentColumn.tasks, updatedTask],
              }
            }

            return currentColumn
          }),
        }
      })

    default:
      return boards // Wenn keine der oben genannten Aktionen zutrifft, wird der aktuelle Board-State unverändert zurückgegeben. (ehemals setBoards(), was nun dispatch ist)
  }
}

