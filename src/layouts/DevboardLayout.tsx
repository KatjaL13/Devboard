import { Outlet } from "react-router-dom"
import Navbar from "../components/Navbar"

export default function DevboardLayout() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}


