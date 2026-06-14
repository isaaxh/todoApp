"use client";

import { useCallback, useRef, useState } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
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
  onUpdateNotes: (id: string, notes: string) => void;
}

export function TodoList({
  todos,
  onToggle,
  onDelete,
  onUpdateTitle,
  onUpdateDueDate,
  onUpdatePriority,
  onUpdateTags,
  onUpdateNotes,
}: TodoListProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const virtualizer = useVirtualizer({
    count: todos.length,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => 48,
    measureElement: (el) => el.getBoundingClientRect().height,
    getItemKey: (index) => todos[index]?.id ?? index,
    overscan: 5,
  });

  const handleStartEdit = useCallback((id: string) => setEditingId(id), []);
  const handleStopEdit = useCallback(() => setEditingId(null), []);

  if (todos.length === 0) {
    return (
      <p className="text-sm text-muted-foreground text-center py-8">
        No todos yet. Add one above!
      </p>
    );
  }

  return (
    <div ref={scrollRef} className="overflow-auto" style={{ maxHeight: "70vh" }}>
      <div
        className="relative w-full"
        style={{ height: `${virtualizer.getTotalSize()}px` }}
      >
        {virtualizer.getVirtualItems().map((virtualItem) => {
          const todo = todos[virtualItem.index];
          if (!todo) return null;
          return (
            <div
              key={todo.id}
              data-index={virtualItem.index}
              ref={virtualizer.measureElement}
              className="absolute left-0 w-full"
              style={{
                transform: `translateY(${virtualItem.start}px)`,
              }}
            >
              <TodoItem
                todo={todo}
                isEditing={editingId === todo.id}
                onStartEdit={handleStartEdit}
                onStopEdit={handleStopEdit}
                onToggle={onToggle}
                onDelete={onDelete}
                onUpdateTitle={onUpdateTitle}
                onUpdateDueDate={onUpdateDueDate}
                onUpdatePriority={onUpdatePriority}
                onUpdateTags={onUpdateTags}
                onUpdateNotes={onUpdateNotes}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
