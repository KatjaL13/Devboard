import supabase from "@/lib/db"
import type { Task } from "@/types/task"

export async function createBoard(title: string) {
  const { data: board, error } = await supabase
    .from("boards")
    .insert({ title })
    .select()
    .single()
  // insert({ title }): neue Zeile anlegen. id und created_at vergibt die Datenbank.
  // select(): "Schick mir die neue Zeile zurück". Ohne das bekommst du keine ID.
  // single(): Du bekommst ein Objekt statt eines Arrays mit einem Eintrag.

  if (error) throw error
  // Bei einem Fehler brechen wir ab, damit der Aufrufer es merkt.

  const { data: columns, error: columnsError } = await supabase
    .from("column") // Tabelle angeben, ohne das weiß Supabase nicht, wohin
    .insert([
      { title: "To Do", boardId: board.id },
      { title: "In Progress", boardId: board.id },
      { title: "Done", boardId: board.id },
    ])
    .select() // Zeilen zurückbekommen, hier ohne single(), weil es drei sind

  if (columnsError) throw columnsError

  return { board, columns }
}

export async function updateBoardTitle(boardId: string, title: string) {
  const { data, error } = await supabase
    .from("boards")
    .update({ title })
    .eq("id", boardId)
    .select()
    .single()

  if (error) throw error

  return data
}

export async function deleteBoard(boardId: string) {
  const { error } = await supabase.from("boards").delete().eq("id", boardId)

  if (error) throw error
}


export async function createTask(
  columnId: string,
  title: string,
  description: string,
  assignedUser: string,
  dueDate?: string,
  completedAt?: string 
): Promise<Task> {
  const { data, error } = await supabase
    .from("task")
    .insert({
      columnId,
      title,
      description,
      assignedUser,
      dueDate: dueDate || null,
      completedAt: completedAt || null,
    })
    .select()
    .single()

  if (error) throw error

  return {
    id: data.id,
    title: data.title,
    description: data.description ?? "",
    assignedUser: data.assignedUser ?? "",
    dueDate: data.dueDate ?? undefined,
    completedAt: data.completedAt ?? undefined,
  }
}

export async function updateTask(task: Task) {
  const {error} = await supabase
    .from("task")
    .update({
      title: task.title,
      description: task.description,
      assignedUser: task.assignedUser,
      dueDate: task.dueDate || null,
    })
    .eq("id", task.id)

  if (error) throw error
}

export async function deleteTask(task: Task) {
  const { error } = await supabase
    .from("task")
    .delete()
    .eq("id", task.id)

  if (error) throw error
}
  
export async function moveTask(
  taskId: string,
  targetColumnId: string,
  completedAt?: string
) {
  const { error } = await supabase
    .from("task")
    .update({
      columnId: targetColumnId,
      completedAt: completedAt || null,
    })
    .eq("id", taskId)

  if (error) throw error
}

