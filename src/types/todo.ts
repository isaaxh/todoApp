export type Priority = "low" | "medium" | "high";

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
  dueDate: string | null;
  priority: Priority;
  tags: string[];
  notes?: string;
}
