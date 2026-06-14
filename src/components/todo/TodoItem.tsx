"use client";

import { memo, useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, Check, X, ChevronUp } from "lucide-react";
import { Todo, type Priority } from "@/types/todo";
import { BUILT_IN_TAGS } from "@/lib/tags";

const MAX_VISIBLE_TAGS = 3;

interface TodoItemProps {
  todo: Todo;
  isEditing: boolean;
  onStartEdit: (id: string) => void;
  onStopEdit: () => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdateTitle: (id: string, title: string) => void;
  onUpdateDueDate: (id: string, dueDate: string | null) => void;
  onUpdatePriority: (id: string, priority: Priority) => void;
  onUpdateTags: (id: string, tags: string[]) => void;
  onUpdateNotes: (id: string, notes: string) => void;
}

function isOverdue(dueDate: string | null, completed: boolean): boolean {
  if (!dueDate || completed) return false;
  return new Date(dueDate) < new Date(new Date().toDateString());
}

function formatDueDate(dueDate: string): string {
  const d = new Date(dueDate);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

const priorityStyles: Record<Priority, string> = {
  high: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  medium: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  low: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
};

const priorities: Priority[] = ["low", "medium", "high"];

function TodoItemInner({
  todo,
  isEditing,
  onStartEdit,
  onStopEdit,
  onToggle,
  onDelete,
  onUpdateTitle,
  onUpdateDueDate,
  onUpdatePriority,
  onUpdateTags,
  onUpdateNotes,
}: TodoItemProps) {
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDueDate, setEditDueDate] = useState(todo.dueDate ?? "");
  const [editPriority, setEditPriority] = useState(todo.priority);
  const [editNotes, setEditNotes] = useState(todo.notes ?? "");
  const [editTags, setEditTags] = useState<string[]>(todo.tags);
  const [tagInput, setTagInput] = useState("");
  const [showAllTags, setShowAllTags] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const addTag = () => {
    const t = tagInput.trim().toLowerCase();
    if (t && !editTags.includes(t)) {
      setEditTags([...editTags, t]);
    }
    setTagInput("");
  };

  const handleStartEdit = () => {
    setEditTitle(todo.title);
    setEditDueDate(todo.dueDate ?? "");
    setEditPriority(todo.priority);
    setEditNotes(todo.notes ?? "");
    setEditTags(todo.tags);
    onStartEdit(todo.id);
  };

  const handleSave = () => {
    if (editTitle.trim()) {
      onUpdateTitle(todo.id, editTitle);
    }
    onUpdateDueDate(todo.id, editDueDate || null);
    onUpdatePriority(todo.id, editPriority);
    onUpdateNotes(todo.id, editNotes);
    onUpdateTags(todo.id, editTags);
    onStopEdit();
  };

  const handleCancel = () => {
    onStopEdit();
  };

  const overdue = isOverdue(todo.dueDate, todo.completed);

  return (
    <div className={`flex items-center gap-2 py-2 px-3 group rounded-md border-l-2 ${overdue ? "bg-destructive/5 border-destructive" : "border-transparent"}`}>
      <Checkbox
        checked={todo.completed}
        onCheckedChange={() => onToggle(todo.id)}
      />
      {isEditing ? (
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
          <Textarea
            value={editNotes}
            onChange={(e) => setEditNotes(e.target.value)}
            placeholder="Notes (markdown supported)..."
            className="min-h-[60px] text-xs"
          />
          <div className="flex gap-1">
            {priorities.map((p) => (
              <Button
                key={p}
                type="button"
                variant={editPriority === p ? "default" : "outline"}
                size="sm"
                onClick={() => setEditPriority(p)}
                className="flex-1 h-7 text-xs"
              >
                {p}
              </Button>
            ))}
          </div>
          <div className="flex gap-1.5 flex-wrap items-center">
            {editTags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[11px] font-medium bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
              >
                {tag}
                <button type="button" onClick={() => setEditTags(editTags.filter((t) => t !== tag))} className="hover:text-zinc-900 dark:hover:text-zinc-100">
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
            <Input
              placeholder="Add tag..."
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === ",") {
                  e.preventDefault();
                  addTag();
                }
              }}
              onBlur={addTag}
              className="h-6 w-28 text-xs"
            />
            {BUILT_IN_TAGS.some((t) => !editTags.includes(t)) && (
              <button
                type="button"
                onClick={() => setShowSuggestions(!showSuggestions)}
                className="text-[11px] px-1.5 py-0.5 rounded text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
              >
                {showSuggestions ? "Hide suggestions" : "Suggestions"}
              </button>
            )}
            {showSuggestions && (
              <div className="flex gap-1 flex-wrap w-full">
                {BUILT_IN_TAGS.filter((t) => !editTags.includes(t)).map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setEditTags([...editTags, tag])}
                    className="text-[11px] px-1.5 py-0.5 rounded border border-dashed border-zinc-300 dark:border-zinc-600 text-zinc-500 dark:text-zinc-400 hover:border-zinc-400 dark:hover:border-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
                  >
                    +{tag}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="flex-1 min-w-0 flex flex-col gap-0.5">
          <div className="flex items-center gap-2">
            <span
              className={`text-sm truncate ${todo.completed ? "line-through text-muted-foreground" : ""}`}
            >
              {todo.title}
            </span>
            <span className={`shrink-0 px-1.5 py-0.5 rounded text-[10px] font-medium leading-none ${priorityStyles[todo.priority]}`}>
              {todo.priority}
            </span>
            {todo.dueDate && (
              <span
                className={`shrink-0 text-xs ${
                  overdue ? "text-destructive font-medium" : "text-muted-foreground"
                }`}
              >
                {formatDueDate(todo.dueDate)}
              </span>
            )}
            <div className="ml-auto flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8"
                onClick={handleStartEdit}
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
          </div>
          {todo.tags.length > 0 && (
            <div className="flex gap-1 flex-wrap">
              {(showAllTags ? todo.tags : todo.tags.slice(0, MAX_VISIBLE_TAGS)).map((tag) => (
                <span
                  key={tag}
                  className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                >
                  {tag}
                </span>
              ))}
              {todo.tags.length > MAX_VISIBLE_TAGS && (
                <button
                  type="button"
                  onClick={() => setShowAllTags(!showAllTags)}
                  className="px-1.5 py-0.5 rounded text-[10px] font-medium text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
                >
                  {showAllTags ? <ChevronUp className="h-3 w-3" /> : `+${todo.tags.length - MAX_VISIBLE_TAGS}`}
                </button>
              )}
            </div>
          )}
          {todo.notes && (
            <div className="text-xs text-muted-foreground whitespace-pre-wrap mt-1 line-clamp-3">
              {todo.notes}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export const TodoItem = memo(TodoItemInner);
