"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Plus, X } from "lucide-react";
import type { Priority } from "@/types/todo";
import { BUILT_IN_TAGS } from "@/lib/tags";

interface TodoFormProps {
  onAdd: (title: string, dueDate?: string | null, priority?: Priority, tags?: string[], notes?: string) => void;
}

const priorities: { value: Priority; label: string }[] = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

export function TodoForm({ onAdd }: TodoFormProps) {
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [notes, setNotes] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const addTag = () => {
    const t = tagInput.trim().toLowerCase();
    if (t && !tags.includes(t)) {
      setTags([...tags, t]);
    }
    setTagInput("");
  };

  const handleTagKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title, dueDate || null, priority, tags, notes || undefined);
    setTitle("");
    setDueDate("");
    setPriority("medium");
    setNotes("");
    setTags([]);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <div className="flex flex-1 flex-col gap-2">
        <div className="flex gap-2">
          <Input
            placeholder="Add a todo..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1"
          />
          <Input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="w-40"
          />
        </div>
        <div className="flex gap-2">
          {priorities.map((p) => (
            <Button
              key={p.value}
              type="button"
              variant={priority === p.value ? "default" : "outline"}
              size="sm"
              onClick={() => setPriority(p.value)}
              className="flex-1"
            >
              {p.label}
            </Button>
          ))}
          <Button type="submit" size="icon" disabled={!title.trim()}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex gap-1.5 flex-wrap items-center">
          {tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[11px] font-medium bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
            >
              {tag}
              <button type="button" onClick={() => setTags(tags.filter((t) => t !== tag))} className="hover:text-zinc-900 dark:hover:text-zinc-100">
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
          <Input
            placeholder="Add tag..."
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleTagKeyDown}
            onBlur={addTag}
            className="h-6 w-28 text-xs"
          />
          {BUILT_IN_TAGS.some((t) => !tags.includes(t)) && (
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
              {BUILT_IN_TAGS.filter((t) => !tags.includes(t)).map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setTags([...tags, tag])}
                  className="text-[11px] px-1.5 py-0.5 rounded border border-dashed border-zinc-300 dark:border-zinc-600 text-zinc-500 dark:text-zinc-400 hover:border-zinc-400 dark:hover:border-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
                >
                  +{tag}
                </button>
              ))}
            </div>
          )}
          <Textarea
            placeholder="Notes (markdown supported)..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="min-h-[60px] text-xs"
          />
        </div>
      </div>
    </form>
  );
}
