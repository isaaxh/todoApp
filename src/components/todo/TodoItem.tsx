"use client";

import { memo, useCallback, useEffect, useRef, useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { Pencil, Trash2, Check, X } from "lucide-react";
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
  high: "bg-destructive/10 text-destructive",
  medium: "bg-primary/10 text-primary",
  low: "bg-accent/10 text-accent",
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
  const [viewDetails, setViewDetails] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleToggleDetails = useCallback(() => {
    if (!isEditing) setViewDetails((v) => !v);
  }, [isEditing]);

  useEffect(() => {
    if (!viewDetails) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (cardRef.current && !cardRef.current.contains(e.target as Node)) {
        setViewDetails(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [viewDetails]);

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
    <div
      ref={cardRef}
      onClick={handleToggleDetails}
      className={`flex items-start gap-3 py-3 px-3 group rounded-lg transition-all duration-150 hover:-translate-y-0.5 hover:shadow-sm cursor-pointer ${overdue ? "bg-destructive/5" : ""} ${viewDetails ? "bg-muted/20" : ""}`}
    >
      <Checkbox
        checked={todo.completed}
        onCheckedChange={() => onToggle(todo.id)}
        onClick={(e) => e.stopPropagation()}
        className="mt-0.5"
      />
      {isEditing ? (
        <div className="flex flex-1 flex-col gap-2">
          <div className="flex gap-2">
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
            <DatePicker
              value={editDueDate}
              onChange={setEditDueDate}
              className="w-36"
            />
            <Button
              size="icon"
              variant="default"
              className="h-8 w-8 shrink-0"
              onClick={(e) => { e.stopPropagation(); handleSave(); }}
            >
              <Check className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8 shrink-0"
              onClick={(e) => { e.stopPropagation(); handleCancel(); }}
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
                className="flex-1 h-7 text-xs capitalize"
              >
                {p}
              </Button>
            ))}
          </div>
          <div className="flex gap-1.5 flex-wrap items-center">
            {editTags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[11px] font-mono font-medium bg-secondary/60 text-secondary-foreground"
              >
                {tag}
                <button type="button" onClick={() => setEditTags(editTags.filter((t) => t !== tag))} className="hover:text-foreground transition-colors">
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
              className="h-6 w-28 text-xs font-mono"
            />
            {BUILT_IN_TAGS.some((t) => !editTags.includes(t)) && (
              <button
                type="button"
                onClick={() => setShowSuggestions(!showSuggestions)}
                className="micro-label text-muted-foreground hover:text-foreground transition-colors px-1"
              >
                {showSuggestions ? "Hide" : "Suggestions"}
              </button>
            )}
            {showSuggestions && (
              <div className="flex gap-1 flex-wrap w-full">
                {BUILT_IN_TAGS.filter((t) => !editTags.includes(t)).map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setEditTags([...editTags, tag])}
                    className="text-[11px] px-1.5 py-0.5 rounded border border-dashed border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground transition-colors font-mono"
                  >
                    +{tag}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="flex-1 min-w-0 flex flex-col gap-1">
          <div className="flex items-start gap-2">
            <div className="flex-1 min-w-0">
              <span
                className={`text-sm font-medium leading-snug transition-all duration-200 ${todo.completed ? "line-through text-muted-foreground" : ""}`}
              >
                {todo.title}
              </span>
              <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                <span className={`micro-label px-1.5 py-0.5 rounded ${priorityStyles[todo.priority]}`}>
                  {todo.priority}
                </span>
                {todo.dueDate && (
                  <span
                    className={`micro-label ${
                      overdue ? "text-destructive" : "text-muted-foreground"
                    }`}
                  >
                    {formatDueDate(todo.dueDate)}
                  </span>
                )}
                {viewDetails
                  ? todo.tags.map((tag) => (
                      <span key={tag} className="micro-label text-muted-foreground">
                        #{tag}
                      </span>
                    ))
                  : todo.tags.slice(0, MAX_VISIBLE_TAGS).map((tag) => (
                      <span key={tag} className="micro-label text-muted-foreground">
                        #{tag}
                      </span>
                    ))}
                {!viewDetails && todo.tags.length > MAX_VISIBLE_TAGS && (
                  <span className="micro-label text-muted-foreground">
                    +{todo.tags.length - MAX_VISIBLE_TAGS}
                  </span>
                )}
              </div>
              {!viewDetails && todo.notes && (
                <div className="text-xs text-muted-foreground/80 whitespace-pre-wrap mt-1.5 line-clamp-2 leading-relaxed">
                  {todo.notes}
                </div>
              )}
            </div>
            <div className="flex gap-1 shrink-0 pt-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button
                size="icon"
                variant="ghost"
                className="h-7 w-7"
                onClick={(e) => { e.stopPropagation(); handleStartEdit(); }}
              >
                <Pencil className="h-3.5 w-3.5" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="h-7 w-7 hover:text-destructive"
                onClick={(e) => { e.stopPropagation(); onDelete(todo.id); }}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
          {viewDetails && (
            <div className="flex flex-col gap-2 mt-1 animate-in fade-in slide-in-from-top-1 duration-200">
              {todo.notes && (
                <div className="text-xs text-muted-foreground/80 whitespace-pre-wrap leading-relaxed rounded-lg bg-muted/30 p-3">
                  {todo.notes}
                </div>
              )}
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); setViewDetails(false); }}
                className="micro-label text-muted-foreground hover:text-foreground transition-colors self-start"
              >
                Show less
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export const TodoItem = memo(TodoItemInner);
