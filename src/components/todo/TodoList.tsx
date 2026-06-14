"use client";

import { Todo } from "@/types/todo";
import { TodoItem } from "./TodoItem";

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdateTitle: (id: string, title: string) => void;
  onUpdateDueDate: (id: string, dueDate: string | null) => void;
}

export function TodoList({
  todos,
  onToggle,
  onDelete,
  onUpdateTitle,
  onUpdateDueDate,
}: TodoListProps) {
  if (todos.length === 0) {
    return (
      <p className="text-sm text-muted-foreground text-center py-8">
        No todos yet. Add one above!
      </p>
    );
  }

  return (
    <div className="flex flex-col">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdateTitle={onUpdateTitle}
          onUpdateDueDate={onUpdateDueDate}
        />
      ))}
    </div>
  );
}
