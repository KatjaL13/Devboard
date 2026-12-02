import { Button } from "@/components/ui/button"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { useUser } from "@/context/UserContext"
import type { User } from "@/types/user"

export default function Profile() {
  const { user, setUser } = useUser()
  const [username, setUsername] = useState(user?.username ?? "")

  function handleSaveUser(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!username.trim()) {
      return
    }

    const updatedUser: User = {
      id: user?.id ?? crypto.randomUUID(),
      username: username.trim(),
    }

    setUser(updatedUser)
    setUsername(updatedUser.username)
  }

  return (
    <div className="mx-auto max-w-md">
      <h1 className="text-2xl font-semibold">Profil</h1>

      <Card className="mt-6 rounded-sm">
        <CardHeader>
          <CardTitle>
            {user ? "Nutzername ändern" : "Nutzername erstellen"}
          </CardTitle>
          <CardDescription className="text-xs">
            Lege deinen Anzeigennamen für das Kanban-Board fest.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form className="flex flex-col gap-2" onSubmit={handleSaveUser}>
            <label htmlFor="username" className="font-semibold">
              Name
            </label>

            <Input
              id="username"
              placeholder="Nutzername eingeben"
              className="rounded-sm"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <Button
              type="submit"
              disabled={!username.trim()}
              className="self-start rounded-sm bg-blue-300 p-4 text-xs text-primary transition-colors duration-200 hover:bg-blue-400"
            >
              Speichern
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}


