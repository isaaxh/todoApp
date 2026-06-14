"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import type { Priority } from "@/types/todo";

interface TodoFormProps {
  onAdd: (title: string, dueDate?: string | null, priority?: Priority) => void;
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title, dueDate || null, priority);
    setTitle("");
    setDueDate("");
    setPriority("medium");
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
      </div>
    </form>
  );
}
