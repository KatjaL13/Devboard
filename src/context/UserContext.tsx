import { createContext, useContext } from "react"
import type { User } from "@/types/user"

interface UserContextType {
  user: User | null
  setUser: React.Dispatch<React.SetStateAction<User | null>> 
} 

export const UserContext = createContext<UserContextType | null>(null)

export function useUser() {
  const context = useContext(UserContext)

  if (!context) {
    throw new Error("UserContext fehlt")
  }

  return context
}


