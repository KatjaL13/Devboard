import BoardCard from "@/components/BoardCard"
import { useBoards } from "@/context/BoardContext"
import BoardCreateDialog from "@/components/BoardCreateDialog"


export default function BoardOverview() {
  const { boards } = useBoards()


  return (
    <section>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Meine Boards</h1>
        <BoardCreateDialog />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {boards.map((board) => (
          <BoardCard key={board.id} board={board} />
        ))}
      </div>
    </section>
  )
}
