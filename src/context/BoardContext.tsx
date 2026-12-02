import { createContext, useContext } from "react"
import type { Board } from "@/types/board"
import type { BoardAction } from "@/reducer/boardReducer"

interface BoardContextType {
  boards: Board[]
  dispatch: React.Dispatch<BoardAction>
}

export const BoardContext = createContext<BoardContextType | null>(null)

export function useBoards() {
  const context = useContext(BoardContext)

  if (!context) {
    throw new Error("BoardContext fehlt")
  }

  return context
}

