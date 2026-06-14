"use client";

import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, Check, X } from "lucide-react";
import { Todo } from "@/types/todo";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdateTitle: (id: string, title: string) => void;
  onUpdateDueDate: (id: string, dueDate: string | null) => void;
}

function isOverdue(dueDate: string | null, completed: boolean): boolean {
  if (!dueDate || completed) return false;
  return new Date(dueDate) < new Date(new Date().toDateString());
}

function formatDueDate(dueDate: string): string {
  const d = new Date(dueDate);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function TodoItem({
  todo,
  onToggle,
  onDelete,
  onUpdateTitle,
  onUpdateDueDate,
}: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDueDate, setEditDueDate] = useState(todo.dueDate ?? "");

  const handleSave = () => {
    if (editTitle.trim()) {
      onUpdateTitle(todo.id, editTitle);
    }
    onUpdateDueDate(todo.id, editDueDate || null);
    setEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setEditDueDate(todo.dueDate ?? "");
    setEditing(false);
  };

  const overdue = isOverdue(todo.dueDate, todo.completed);

  return (
    <div className={`flex items-center gap-2 py-2 px-3 group rounded-md border-l-2 ${overdue ? "bg-destructive/5 border-destructive" : "border-transparent"}`}>
      <Checkbox
        checked={todo.completed}
        onCheckedChange={() => onToggle(todo.id)}
      />
      {editing ? (
        <div className="flex flex-1 flex-col gap-1">
          <div className="flex gap-1">
            <Input
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="flex-1 h-8"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSave();
                if (e.key === "Escape") handleCancel();
              }}
            />
            <Input
              type="date"
              value={editDueDate}
              onChange={(e) => setEditDueDate(e.target.value)}
              className="w-40 h-8"
            />
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8"
              onClick={handleSave}
            >
              <Check className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8"
              onClick={handleCancel}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex-1 min-w-0">
            <span
              className={`text-sm ${todo.completed ? "line-through text-muted-foreground" : ""}`}
            >
              {todo.title}
            </span>
            {todo.dueDate && (
              <span
                className={`ml-2 text-xs ${
                  overdue ? "text-destructive font-medium" : "text-muted-foreground"
                }`}
              >
                {formatDueDate(todo.dueDate)}
              </span>
            )}
          </div>
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8"
              onClick={() => {
                setEditing(true);
                setEditTitle(todo.title);
                setEditDueDate(todo.dueDate ?? "");
              }}
            >
              <Pencil className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8"
              onClick={() => onDelete(todo.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
