"use client";

import { useState } from "react";
import { Todo, type Priority } from "@/types/todo";
import { TodoItem } from "./TodoItem";

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdateTitle: (id: string, title: string) => void;
  onUpdateDueDate: (id: string, dueDate: string | null) => void;
  onUpdatePriority: (id: string, priority: Priority) => void;
  onUpdateTags: (id: string, tags: string[]) => void;
}

export function TodoList({
  todos,
  onToggle,
  onDelete,
  onUpdateTitle,
  onUpdateDueDate,
  onUpdatePriority,
  onUpdateTags,
}: TodoListProps) {
  const [editingId, setEditingId] = useState<string | null>(null);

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
          isEditing={editingId === todo.id}
          onStartEdit={() => setEditingId(todo.id)}
          onStopEdit={() => setEditingId(null)}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdateTitle={onUpdateTitle}
          onUpdateDueDate={onUpdateDueDate}
          onUpdatePriority={onUpdatePriority}
          onUpdateTags={onUpdateTags}
        />
      ))}
    </div>
  );
}
