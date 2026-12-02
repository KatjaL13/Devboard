import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom"
import Profile from "./pages/Profile/Profile"
import BoardDetails from "./pages/BoardDetails/BoardDetails"
import BoardOverview from "./pages/BoardOverview/BoardOverview"
import DevboardLayout from "./layouts/DevboardLayout"
import { useState, useEffect, useReducer } from "react"
import { BoardContext } from "@/context/BoardContext"
import { UserContext } from "@/context/UserContext"
import type { User } from "@/types/user"
import type { Board } from "@/types/board"
import { boardReducer } from "@/reducer/boardReducer"

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/devboard/boards" replace />,
  },
  {
    path: "/devboard",
    element: <DevboardLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="boards" replace />,
      },
      {
        path: "boards",
        children: [
          {
            index: true,
            element: <BoardOverview />,
          },
          {
            path: ":boardId",
            element: <BoardDetails />,
          },
        ],
      },
      {
        path: "profile",
        element: <Profile />,
      },
    ],
  },
])

export function App() {
  const [boards, dispatch] = useReducer(boardReducer, [], (): Board[] => {
    const savedBoards = localStorage.getItem("boardsData")

    return savedBoards ? JSON.parse(savedBoards) : []
  })

  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem("userData")

    return savedUser ? JSON.parse(savedUser) : null
  })

  useEffect(() => {
    localStorage.setItem("boardsData", JSON.stringify(boards))
  }, [boards])

  useEffect(() => {
    localStorage.setItem("userData", JSON.stringify(user))
  }, [user])

  return (
    <BoardContext.Provider value={{ boards, dispatch }}>
      <UserContext.Provider value={{ user, setUser }}>
        <RouterProvider router={router} />
      </UserContext.Provider>
    </BoardContext.Provider>
  )
}

export default App
