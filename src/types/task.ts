export interface Task {
  id: string
  title: string
  description: string
  assignedUser: string
  dueDate?: string
  completedAt?: string
}