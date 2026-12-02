import { Link } from "react-router-dom"
import { LayoutDashboard, User } from "lucide-react"
import { useUser } from "@/context/UserContext"

export default function Navbar() {
  const { user } = useUser()

  return (
    <header className="w-full border-b-3 border-b-blue-300 bg-black py-4 text-white">
      <nav className="mx-auto flex h-8 max-w-7xl items-center justify-between px-4">
        <Link
          to="/devboard/boards"
          className="flex items-center gap-1.5 font-semibold text-blue-300 transition-colors duration-200 hover:text-blue-400"
        >
          <LayoutDashboard size={20} />
          Devboard
        </Link>

        <Link
          to="/devboard/profile"
          className="flex items-center gap-1 text-sm font-light transition-colors duration-200 hover:text-blue-400"
        >
          <User size={20} />
          {user?.username ?? "Nutzername"}
        </Link>
      </nav>
    </header>
  )
}
