"use client";

import { Todo } from "@/types/todo";
import { TodoItem } from "./TodoItem";

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdateTitle: (id: string, title: string) => void;
}

export function TodoList({
  todos,
  onToggle,
  onDelete,
  onUpdateTitle,
}: TodoListProps) {
  if (todos.length === 0) {
    return (
      <p className="text-sm text-muted-foreground text-center py-8">
        No todos yet. Add one above!
      </p>
    );
  }

  return (
    <div className="divide-y">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdateTitle={onUpdateTitle}
        />
      ))}
    </div>
  );
}
